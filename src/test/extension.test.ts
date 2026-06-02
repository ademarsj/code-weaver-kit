import * as assert from "assert";
import * as vscode from "vscode";

suite("Extension", () => {
  suiteSetup(async () => {
    await vscode.extensions.getExtension("undefined_publisher.code-weaver-kit")?.activate();
  });

  test("organizeInColumns command is registered", async () => {
    const commands = await vscode.commands.getCommands();
    assert.ok(
      commands.includes("code-weaver-kit.organizeInColumns"),
      "organizeInColumns command should be registered",
    );
  });

  test("alignBySeparator command is registered", async () => {
    const commands = await vscode.commands.getCommands();
    assert.ok(
      commands.includes("code-weaver-kit.alignBySeparator"),
      "alignBySeparator command should be registered",
    );
  });
});
