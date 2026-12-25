import { startServerTelemetry } from 'src/engine/core-modules/server-telemetry/server-telemetry';

// Imported first by the entry points: pg can only be instrumented before it is loaded
startServerTelemetry();
