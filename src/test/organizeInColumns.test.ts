import * as assert from "assert";
import { organizeInColumns } from "../utils/organizeInColumns";

suite("organizeInColumns", () => {
  test("groups lines into N columns", () => {
    const lines = ["a", "b", "c", "d"];
    assert.strictEqual(organizeInColumns(lines, 2), "a b\nc d");
  });

  test("handles odd number of elements", () => {
    const lines = ["a", "b", "c", "d", "e"];
    assert.strictEqual(organizeInColumns(lines, 2), "a b\nc d\ne");
  });

  test("n=1 keeps one element per line", () => {
    const lines = ["a", "b", "c"];
    assert.strictEqual(organizeInColumns(lines, 1), "a\nb\nc");
  });

  test("n larger than total elements produces a single line", () => {
    const lines = ["a", "b", "c"];
    assert.strictEqual(organizeInColumns(lines, 10), "a b c");
  });

  test("filters empty and blank lines", () => {
    const lines = ["a", "", "b", "   ", "c"];
    assert.strictEqual(organizeInColumns(lines, 2), "a b\nc");
  });

  test("trims whitespace from each element", () => {
    const lines = ["  a  ", "  b  ", "  c  "];
    assert.strictEqual(organizeInColumns(lines, 3), "a b c");
  });

  test("returns empty string when all lines are blank", () => {
    assert.strictEqual(organizeInColumns(["", "   "], 2), "");
  });

  test("preserves content with commas", () => {
    const lines = ["example1,", "example2,", "example3,", "example4,"];
    assert.strictEqual(
      organizeInColumns(lines, 2),
      "example1, example2,\nexample3, example4,",
    );
  });
});
