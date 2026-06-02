export function alignBySeparator(lines: string[], separator: string): string | null {
  const parts = lines.map((line) => {
    const idx = line.indexOf(separator);
    if (idx === -1) {
      return null;
    }
    return {
      left: line.substring(0, idx).trimEnd(),
      right: line.substring(idx),
    };
  });

  const validParts = parts.filter(
    (p): p is { left: string; right: string } => p !== null,
  );

  if (validParts.length === 0) {
    return null;
  }

  const maxLeft = Math.max(...validParts.map((p) => p.left.length));

  return lines
    .map((line, i) => {
      const p = parts[i];
      return p ? p.left.padEnd(maxLeft) + p.right : line;
    })
    .join("\n");
}
