import { instrumentStaffFetch } from '@/staff-telemetry/services/instrumentStaffFetch';

const ORIGIN = window.location.origin;

describe('instrumentStaffFetch', () => {
  let fetchFunction: jest.Mock;
  let onFailure: jest.Mock;
  let instrumented: typeof fetch;

  beforeEach(() => {
    fetchFunction = jest.fn();
    onFailure = jest.fn();
    instrumented = instrumentStaffFetch({
      fetchFunction,
      apiOrigin: ORIGIN,
      onFailure,
    });
  });

  it('should report API error statuses and hand back the response', async () => {
    const response = { status: 500 };
    fetchFunction.mockResolvedValue(response);

    await expect(
      instrumented(`${ORIGIN}/rest/people/ana%40x.pt?q=Sol`, {
        method: 'patch',
      }),
    ).resolves.toBe(response);
    expect(onFailure).toHaveBeenCalledWith({
      method: 'PATCH',
      path: '/rest/people/redacted',
      status: 500,
      duration_ms: expect.any(Number),
    });
  });

  it('should not report a token carried in a file path', async () => {
    fetchFunction.mockResolvedValue({ status: 404 });

    await instrumented(
      `${ORIGIN}/files/eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.abc/a.pdf`,
    );

    expect(onFailure).toHaveBeenCalledWith(
      expect.objectContaining({ path: '/redacted' }),
    );
  });

  it('should read the method and URL from a request object', async () => {
    fetchFunction.mockResolvedValue({ status: 403 });

    await instrumented({
      url: `${ORIGIN}/metadata`,
      method: 'POST',
    } as Request);

    expect(onFailure).toHaveBeenCalledWith(
      expect.objectContaining({ method: 'POST', path: '/metadata' }),
    );
  });

  it('should tell only our own server which visit a call belongs to', async () => {
    const getSessionId = jest.fn<string | undefined, []>(() => 'visit-1');
    fetchFunction.mockResolvedValue({ status: 200 });
    instrumented = instrumentStaffFetch({
      fetchFunction,
      apiOrigin: ORIGIN,
      onFailure,
      getSessionId,
    });
    const init = { method: 'POST', headers: { accept: 'text/plain' } };

    await instrumented('/graphql', init);
    const headers = new Headers(fetchFunction.mock.calls[0][1].headers);
    expect(headers.get('x-posthog-session-id')).toBe('visit-1');
    expect(headers.get('accept')).toBe('text/plain');
    expect(init.headers).toEqual({ accept: 'text/plain' });

    await instrumented('https://api.example.com/graphql', init);
    expect(fetchFunction.mock.calls[1][1]).toBe(init);

    getSessionId.mockReturnValue(undefined);
    await instrumented('/graphql', init);
    expect(fetchFunction.mock.calls[2][1]).toBe(init);

    getSessionId.mockImplementation(() => {
      throw new Error('not ready');
    });
    await instrumented('/graphql', init);
    expect(fetchFunction.mock.calls[3][1]).toBe(init);
  });

  it('should ignore successes and other origins', async () => {
    fetchFunction.mockResolvedValueOnce({ status: 200 });
    fetchFunction.mockResolvedValueOnce({ status: 500 });

    await instrumented('/graphql');
    await instrumented('https://eu.i.posthog.com/e/');

    expect(onFailure).not.toHaveBeenCalled();
  });

  it('should report network failures as status 0 and rethrow', async () => {
    const error = new TypeError('Failed to fetch');
    fetchFunction.mockRejectedValue(error);

    await expect(instrumented('/graphql')).rejects.toBe(error);
    expect(onFailure).toHaveBeenCalledWith(
      expect.objectContaining({ method: 'GET', status: 0 }),
    );
  });

  it('should ignore aborted and unloading requests', async () => {
    const controller = new AbortController();
    controller.abort();
    fetchFunction.mockRejectedValue(new TypeError('aborted'));

    await expect(
      instrumented('/graphql', { signal: controller.signal }),
    ).rejects.toThrow();

    window.dispatchEvent(new Event('pagehide'));
    await expect(instrumented('/graphql')).rejects.toThrow();

    expect(onFailure).not.toHaveBeenCalled();
    window.dispatchEvent(new Event('pageshow'));
  });

  it('should never let reporting change the result', async () => {
    onFailure.mockImplementation(() => {
      throw new Error('reporting');
    });
    fetchFunction.mockResolvedValue({ status: 404 });

    await expect(instrumented('/graphql')).resolves.toEqual({ status: 404 });
  });
});
