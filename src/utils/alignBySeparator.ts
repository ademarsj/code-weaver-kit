export type PaddingDir = "left" | "right";

export function alignBySeparator(
  lines: string[],
  separator: string,
  align: PaddingDir = "left",
): string | null {
  const splitLines = lines.map((line) =>
    line.split(separator).map((p) => p.trim()),
  );

  const maxCols = Math.max(...splitLines.map((parts) => parts.length));

  if (maxCols <= 1) {
    return null;
  }

  const colWidths: number[] = [];
  for (let col = 0; col < maxCols - 1; col++) {
    const widths = splitLines
      .filter((parts) => parts.length >= col + 2)
      .map((parts) => parts[col].length);
    colWidths[col] = widths.length > 0 ? Math.max(...widths) : 0;
  }

  return splitLines
    .map((parts) =>
      parts
        .map((part, j) => {
          if (j < parts.length - 1) {
            const padded =
              align === "right"
                ? part.padStart(colWidths[j])
                : part.padEnd(colWidths[j]);
            return padded + separator + " ";
          }
          return part;
        })
        .join("")
        .trimEnd(),
    )
    .join("\n");
}
