const PLAIN_SEGMENT = /^(?!.*\d{4})[A-Za-z][\w-]{0,40}$/;
const MAX_SEGMENTS = 4;

// Ids, file names and anything a user can write become `:x`
export const getRequestRoute = (path: string): string => {
  const segments = path.split(/[?#]/, 1)[0].split('/').filter(Boolean);

  return `/${segments
    .slice(0, MAX_SEGMENTS)
    .map((segment, index) =>
      PLAIN_SEGMENT.test(segment) && !(index > 0 && segments[0] === 'files')
        ? segment
        : ':x',
    )
    .join('/')}`;
};
