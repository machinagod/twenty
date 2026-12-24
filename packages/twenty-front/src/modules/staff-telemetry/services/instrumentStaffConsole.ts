import { type StaffConsoleMethod } from '@/staff-telemetry/types/StaffConsoleMethod';

type InstrumentStaffConsoleArgs = {
  target: Pick<Console, StaffConsoleMethod>;
  onLog: (method: StaffConsoleMethod, values: unknown[]) => void;
};

const METHODS: StaffConsoleMethod[] = ['log', 'info', 'debug', 'warn', 'error'];

export const instrumentStaffConsole = ({
  target,
  onLog,
}: InstrumentStaffConsoleArgs) => {
  // Anything the logging path writes to the console must not be logged again
  let isLogging = false;

  for (const method of METHODS) {
    const original = target[method];

    const wrapper = (...values: unknown[]) => {
      original.apply(target, values);

      if (isLogging) {
        return;
      }

      isLogging = true;

      try {
        onLog(method, values);
      } catch {
        // Logging must never break the caller
      } finally {
        isLogging = false;
      }
    };

    // PostHog writes its own messages to the console through this
    target[method] = Object.assign(wrapper, { __rrweb_original__: original });
  }
};
