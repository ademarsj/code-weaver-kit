import * as assert from "assert";
import { detectSeparator } from "../utils/detectSeparator";

suite("detectSeparator", () => {
  test("returns = as default when no known separator is found", () => {
    assert.strictEqual(detectSeparator(["hello", "world"]), "=");
  });

  test("returns = as default for empty input", () => {
    assert.strictEqual(detectSeparator([]), "=");
  });

  test("returns = as default when all lines are blank", () => {
    assert.strictEqual(detectSeparator(["", "   ", "\t"]), "=");
  });

  test("detects = in simple assignments", () => {
    const lines = ["x = 1", "y = 2", "z = 3"];
    assert.strictEqual(detectSeparator(lines), "=");
  });

  test("detects : in object-like lines", () => {
    const lines = ["name: foo", "value: bar", "type: baz"];
    assert.strictEqual(detectSeparator(lines), ":");
  });

  test("prefers the most frequent separator", () => {
    const lines = ["a = 1", "b = 2", "c: 3"];
    assert.strictEqual(detectSeparator(lines), "=");
  });

  test("detects => over =", () => {
    const lines = ["a => 1", "b => 2"];
    assert.strictEqual(detectSeparator(lines), "=>");
  });

  test("detects === over ==", () => {
    const lines = ["a === b", "c === d"];
    assert.strictEqual(detectSeparator(lines), "===");
  });

  test("ignores blank lines when counting", () => {
    const lines = ["", "x = 1", "   ", "y = 2"];
    assert.strictEqual(detectSeparator(lines), "=");
  });
});
