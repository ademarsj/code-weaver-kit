import * as vscode from "vscode";

export function getSelectedLines(
  editor: vscode.TextEditor,
): vscode.Selection | null {
  const selection = editor.selection;
  if (selection.isEmpty) {
    vscode.window.showErrorMessage(
      "Select some text before running this command.",
    );
    return null;
  }

  return selection;
}

export function getActiveEditor(): vscode.TextEditor | null {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showErrorMessage("No active text editor found.");
    return null;
  }

  return editor;
}
