export const STAFF_LOG_LIMITS = {
  // Characters kept of each record
  bodyLength: 2000,
  // Characters scrubbed: beyond the kept ones, so a secret is not cut in two
  inputLength: 8000,
  // Longer than any card or IBAN, dropped from the end of a cut text
  cutMargin: 50,
  // Values walked in one logged object
  objectValues: 1000,
  // A render loop must not flood the project or slow the page down
  recordsPerWindow: 100,
  windowMs: 10_000,
};
