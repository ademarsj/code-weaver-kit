import * as vscode from "vscode";
import { detectSeparator } from "./utils/detectSeparator";
import { getActiveEditor, getSelectedLines } from "./utils/vscode-text";
import { organizeInColumns } from "./utils/organizeInColumns";
import { alignBySeparator } from "./utils/alignBySeparator";

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(registerOrganizeInColumns());
  context.subscriptions.push(registerAlignBySeparator());
}

function registerOrganizeInColumns(): vscode.Disposable {
  return vscode.commands.registerCommand(
    "code-weaver-kit.organizeInColumns",
    async () => {
      const editor = getActiveEditor();

      if (!editor) {
        return;
      }

      const selection = getSelectedLines(editor);

      if (!selection) {
        return;
      }

      const input = await vscode.window.showInputBox({
        prompt: "How many items per line?",
        placeHolder: "2",
        validateInput: (value) => {
          const n = parseInt(value);
          return isNaN(n) || n < 1
            ? "Enter a positive integer."
            : null;
        },
      });

      if (!input) {
        return;
      }

      const selectedText = editor.document.getText(selection);
      const result = organizeInColumns(selectedText.split("\n"), parseInt(input));

      editor.edit((editBuilder) => {
        editBuilder.replace(selection, result);
      });
    },
  );
}

function registerAlignBySeparator(): vscode.Disposable {
  return vscode.commands.registerCommand(
    "code-weaver-kit.alignBySeparator",
    async () => {
      const editor = getActiveEditor();

      if (!editor) {
        return;
      }

      const selection = getSelectedLines(editor);

      if (!selection) {
        return;
      }

      const selectedText = editor.document.getText(selection);
      const lines = selectedText.split("\n");

      const separator = await vscode.window.showInputBox({
        prompt: "Separator to align by (e.g. = or :)",
        value: detectSeparator(lines),
        validateInput: (v) =>
          v.trim().length === 0 ? "Please enter a separator." : null,
      });

      if (!separator) {
        return;
      }

      const result = alignBySeparator(lines, separator);

      if (result === null) {
        vscode.window.showErrorMessage(
          `Separator "${separator}" not found in current selection.`,
        );
        return;
      }

      editor.edit((editBuilder) => {
        editBuilder.replace(selection, result);
      });
    },
  );
}

export function deactivate() {}
