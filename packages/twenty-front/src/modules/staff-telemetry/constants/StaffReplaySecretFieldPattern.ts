// The one list of names that mark a value as secret: fields, JSON keys,
// assignments and labels. NIF is left out on purpose
export const STAFF_REPLAY_SECRET_FIELD_PATTERN =
  /pass|pwd|senha|palavra.?passe|secret|segredo|token|api.?key|private.?key|chave|authorization|cookie|cvv|cvc|card|card.?number|cart(?:[aã]o|[oõ]es)|iban|(?:(?<![a-z])|(?<=\\[nrtbf]))pins?(?![a-z])|pin.?code|(?:card|user|staff|new|old|current|confirm|admin|customer|employee|security|unlock|login)pin|otp|credential|cc-|one-time-code/i;
