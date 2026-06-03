import * as assert from "assert";
import { alignBySeparator } from "../utils/alignBySeparator";

suite("alignBySeparator", () => {
  test("aligns lines by =", () => {
    const lines = ["exam = 1;", "examp = 2;", "example = 3;", "ex = 4;"];
    const result = alignBySeparator(lines, "=");
    assert.strictEqual(
      result,
      "exam   = 1;\nexamp  = 2;\nexample= 3;\nex     = 4;",
    );
  });

  test("aligns lines by :", () => {
    const lines = ["name: foo", "value: bar", "x: baz"];
    const result = alignBySeparator(lines, ":");
    assert.strictEqual(result, "name : foo\nvalue: bar\nx    : baz");
  });

  test("returns null when separator is not found in any line", () => {
    const lines = ["hello world", "foo bar"];
    assert.strictEqual(alignBySeparator(lines, "="), null);
  });

  test("leaves lines without the separator unchanged", () => {
    const lines = ["a = 1", "no separator here", "b = 2"];
    const result = alignBySeparator(lines, "=");
    assert.strictEqual(result, "a= 1\nno separator here\nb= 2");
  });

  test("handles a single line", () => {
    const lines = ["x = 1"];
    const result = alignBySeparator(lines, "=");
    assert.strictEqual(result, "x= 1");
  });

  test("aligns when all left sides have the same length", () => {
    const lines = ["ab = 1", "cd = 2"];
    const result = alignBySeparator(lines, "=");
    assert.strictEqual(result, "ab= 1\ncd= 2");
  });

  test("aligns all occurrences of the separator in each line", () => {
    const lines = ["a = b = c", "x = y"];
    const result = alignBySeparator(lines, "=");
    assert.strictEqual(result, "a= b= c\nx= y");
  });

  test("aligns multiple columns by comma", () => {
    const lines = ["a, b, c", "dd, ee, fff"];
    const result = alignBySeparator(lines, ",");
    assert.strictEqual(result, "a , b , c\ndd, ee, fff");
  });

  test("align right — single column", () => {
    const lines = ["exam = 1;", "examp = 2;", "example = 3;"];
    const result = alignBySeparator(lines, "=", "right");
    assert.strictEqual(result, "   exam= 1;\n  examp= 2;\nexample= 3;");
  });

  test("align right — multiple columns", () => {
    const lines = ["a, b, c", "dd, ee, fff"];
    const result = alignBySeparator(lines, ",", "right");
    assert.strictEqual(result, " a,  b, c\ndd, ee, fff");
  });
});
