import * as assert from "assert";
import { removeBlankLines } from "../utils/removeBlankLines";

suite("removeBlankLines", () => {
  test("removes empty lines", () => {
    const lines = ["foo", "", "bar"];
    assert.deepStrictEqual(removeBlankLines(lines), ["foo", "bar"]);
  });

  test("removes lines with only spaces", () => {
    const lines = ["foo", "   ", "bar"];
    assert.deepStrictEqual(removeBlankLines(lines), ["foo", "bar"]);
  });

  test("removes lines with only tabs", () => {
    const lines = ["foo", "\t\t", "bar"];
    assert.deepStrictEqual(removeBlankLines(lines), ["foo", "bar"]);
  });

  test("removes lines with mixed whitespace", () => {
    const lines = ["foo", " \t  \t", "bar"];
    assert.deepStrictEqual(removeBlankLines(lines), ["foo", "bar"]);
  });

  test("preserves lines with leading and trailing whitespace", () => {
    const lines = ["  foo  ", "  bar  "];
    assert.deepStrictEqual(removeBlankLines(lines), ["  foo  ", "  bar  "]);
  });

  test("returns empty array when all lines are blank", () => {
    const lines = ["", "   ", "\t"];
    assert.deepStrictEqual(removeBlankLines(lines), []);
  });

  test("returns input unchanged when no blank lines exist", () => {
    const lines = ["foo", "bar", "baz"];
    assert.deepStrictEqual(removeBlankLines(lines), ["foo", "bar", "baz"]);
  });

  test("handles empty input", () => {
    assert.deepStrictEqual(removeBlankLines([]), []);
  });

  test("removes multiple consecutive blank lines", () => {
    const lines = ["foo", "", "", "  ", "bar"];
    assert.deepStrictEqual(removeBlankLines(lines), ["foo", "bar"]);
  });
});
