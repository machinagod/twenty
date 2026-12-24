// The last word of a cut text may be half a secret no pattern recognises
export const cutLogText = (text: string, length: number): string =>
  text.length > length ? text.slice(0, length).replace(/\S+$/, '') : text;
