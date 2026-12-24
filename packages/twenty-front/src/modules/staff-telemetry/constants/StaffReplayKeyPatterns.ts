// Secrets recognisable by their shape, however short
export const STAFF_REPLAY_KEY_PATTERNS = [
  // Invite and password reset links carry their secret in the path
  /(?<=\/(?:invite|reset-password)\/)[^\s/?#"'<>]+/g,
  /(?<=[?&][\w-]*(?:token|key|secret|password|signature|sig|code)=)[^\s&#"'<>]+/gi,
  /eyJ[\w-]+\.[\w-]+\.[\w-]*/g,
  /(?:\b|(?<=\\[nrtbf]))[Bb]earer\s+[\w.~+/=-]+/g,
  /(?:\b|(?<=\\[nrtbf]))(?:sk|pk|rk|whsec|phc|phx|phs|ghp|gho|ghu|ghs|ghr|re|github_pat|glpat|shpat|xox[abposr])_[\w-]{8,}/g,
  /(?:\b|(?<=\\[nrtbf]))(?:sk|glpat|xox[abposr])-[\w-]{16,}/g,
  /(?:\b|(?<=\\[nrtbf]))(?:AKIA|ASIA)[0-9A-Z]{16}\b/g,
];
