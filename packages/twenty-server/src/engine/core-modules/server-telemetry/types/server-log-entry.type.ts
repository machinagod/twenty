export type ServerLogEntry = {
  level: 'warn' | 'error';
  body: string;
  attributes: Record<string, string>;
};
