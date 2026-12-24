// A path also starts after an escape such as a literal \n in encoded text
export const STAFF_LOG_RELATIVE_PATH_PATTERN =
  /(?:(?<![\w*:/.-])|(?<=\\[nrtbf]))\/[^\s"'<>\\?#]+/g;
