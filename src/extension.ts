import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "vscode-git-autosync" is now active!');

	// Git拡張機能への依存関係をチェック
	const gitExtension = vscode.extensions.getExtension('vscode.git');
	if (!gitExtension) {
		vscode.window.showErrorMessage('Git extension is not available');
		return;
	}

	// Git拡張機能がアクティブでない場合はアクティブ化
	if (!gitExtension.isActive) {
		gitExtension.activate().then(() => {
			console.log('Git extension activated');
		});
	}

	let disposable = vscode.commands.registerCommand('vscode-git-autosync.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from vscode-git-autosync!');
	});

	context.subscriptions.push(disposable);
}

export function deactivate() {}