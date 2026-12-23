export type StaffRequestFailure = {
  method: string;
  path: string;
  status: number;
  duration_ms: number;
  operation?: string;
  code?: string;
};
