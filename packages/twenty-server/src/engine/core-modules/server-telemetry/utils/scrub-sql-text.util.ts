import { isString } from '@sniptt/guards';

// Shape of a statement: every value written in it is replaced, and one that cannot be read with certainty is left out
export const scrubSqlText = (sql: unknown): string | null => {
  if (!isString(sql) || sql.length > 20_000) {
    return null;
  }

  // Dollar quoting, escapes and comments can hide where a value ends
  if (/\$[A-Za-z_]*\$|\\|--|\/\*/.test(sql)) {
    return null;
  }

  const shape = sql
    .replace(/'(?:[^']|'')*'/g, '?')
    .replace(/(?<![\w$"])-?\d+(?:\.\d+)?\b/g, '?')
    .replace(/\(\s*(?:\$\d+|\?)(?:\s*,\s*(?:\$\d+|\?))+\s*\)/g, '(?, …)')
    .replace(/\s+/g, ' ')
    .trim();

  return shape.includes("'") ? null : shape.slice(0, 400);
};
