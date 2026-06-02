export function organizeInColumns(lines: string[], n: number): string {
  const elements = lines.map((l) => l.trim()).filter((l) => l.length > 0);
  const rows: string[] = [];
  for (let i = 0; i < elements.length; i += n) {
    rows.push(elements.slice(i, i + n).join(" "));
  }
  return rows.join("\n");
}
