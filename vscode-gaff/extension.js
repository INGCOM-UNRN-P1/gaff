"use strict";

const vscode = require("vscode");
const { execFile } = require("child_process");

function runGaff(args, cwd) {
  return new Promise((resolve) => {
    execFile("gaff", args, { cwd, encoding: "utf8" }, (_err, stdout) => {
      try {
        resolve(JSON.parse(stdout));
      } catch (_e) {
        resolve(null);
      }
    });
  });
}

async function refreshDiagnostics(doc, collection) {
  if (doc.languageId !== "c" || doc.uri.scheme !== "file") {
    return;
  }
  const data = await runGaff(["check", doc.uri.fsPath, "--json"], vscode.workspace.rootPath);
  if (!data || !Array.isArray(data.hallazgos)) {
    return;
  }
  const diags = data.hallazgos.map((h) => {
    const line = Math.max(0, (h.linea || 1) - 1);
    const col = Math.max(0, (h.columna || 1) - 1);
    const range = new vscode.Range(line, col, line, col + 1);
    const sev = h.severidad === "error"
      ? vscode.DiagnosticSeverity.Error
      : vscode.DiagnosticSeverity.Warning;
    const d = new vscode.Diagnostic(range, `[${h.codigo}] ${h.mensaje}`, sev);
    d.code = h.codigo;
    d.source = "gaff";
    return d;
  });
  collection.set(doc.uri, diags);
}

class GaffQuickFixProvider {
  async provideCodeActions(document, range) {
    const actions = await runGaff(["lsp-quickfix", document.uri.fsPath], vscode.workspace.rootPath);
    if (!Array.isArray(actions)) {
      return [];
    }
    const result = [];
    for (const act of actions) {
      const startLine = act.edit && act.edit.range ? act.edit.range.start.line : range.start.line;
      if (startLine !== range.start.line) {
        continue;
      }
      const fix = new vscode.CodeAction(act.title, vscode.CodeActionKind.QuickFix);
      if (act.edit && typeof act.edit.newText === "string") {
        const edit = new vscode.WorkspaceEdit();
        const r = new vscode.Range(
          act.edit.range.start.line,
          act.edit.range.start.character,
          act.edit.range.end.line,
          act.edit.range.end.character
        );
        edit.replace(document.uri, r, act.edit.newText);
        fix.edit = edit;
      }
      result.push(fix);
    }
    return result;
  }
}

function activate(context) {
  const collection = vscode.languages.createDiagnosticCollection("gaff");
  context.subscriptions.push(collection);
  context.subscriptions.push(
    vscode.workspace.onDidSaveTextDocument((doc) => refreshDiagnostics(doc, collection)),
    vscode.workspace.onDidOpenTextDocument((doc) => refreshDiagnostics(doc, collection)),
    vscode.languages.registerCodeActionsProvider(
      { language: "c", scheme: "file" },
      new GaffQuickFixProvider(),
      { providedCodeActionKinds: [vscode.CodeActionKind.QuickFix] }
    ),
    vscode.commands.registerCommand("gaff.autofix", async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        return;
      }
      await runGaff(["check", editor.document.uri.fsPath, "--fix", "--json"], vscode.workspace.rootPath);
      await refreshDiagnostics(editor.document, collection);
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
