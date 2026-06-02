// Ordered by size desc to recognize better
const SEPARATOR_CANDIDATES = [
  "===",
  "!==",
  ":=",
  "=>",
  "==",
  "!=",
  ">=",
  "<=",
  "->",
  ":",
  "=",
  ",",
  ".",
  "|",
  "/",
  "$",
  "(",
  ")",
];

export function detectSeparator(lines: string[]): string {
  const counts = new Map<string, number>();

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      continue;
    }

    for (const sep of SEPARATOR_CANDIDATES) {
      if (trimmed.includes(sep)) {
        counts.set(sep, (counts.get(sep) ?? 0) + 1);
        break; // Only one separator candidate (can be improved)
      }
    }
  }

  if (counts.size === 0) {
    return "=";
  }

  return [...counts.entries()].reduce((best, cur) => {
    return cur[1] > best[1] ? cur : best;
  })[0];
}
