import * as path from 'path';
import * as vscode from 'vscode';
import * as git from './typings/git';

// package.nls.json対応

interface HasRepository {
    repository: git.Repository;
}
interface HasRemote {
    remote: git.Remote;
}
interface HasBranch {
    branch: git.Branch;
}
interface HasReference extends HasRemote, HasBranch { }

export async function index(api: git.API) {

    // ワークスペースに対応したリポジトリリストの取得
    const repositories = (vscode.workspace.workspaceFolders ? vscode.workspace.workspaceFolders : [])
        .map(folder => api.getRepository(folder.uri))
        .filter(repo => repo !== null);

    // UIの作成
    const quickPick = vscode.window.createQuickPick<
        vscode.QuickPickItem & HasRepository
    >();
    quickPick.items = repositories.map(repo => {
        const repoPath = repo!.rootUri.fsPath;
        const repoName = path.basename(repoPath);
        return {
            label: repoName,
            description: repoPath,
            repository: repo
        }
    });
    quickPick.placeholder = 'Select a repository to pull changes from remote';

    let isAccepted: boolean = false;

    quickPick.onDidAccept(async () => {
        isAccepted = true;
        const selectedItem = quickPick.selectedItems[0];
        await selectReference(selectedItem.repository);
    })

    quickPick.onDidHide(() => {
        if (!isAccepted) {
            quickPick.dispose();
        }
    });

    quickPick.show();

}

async function selectReference(repository: git.Repository) {

    // headから現在のブランチを取得し，リモートを特定
    const branch = repository.state.HEAD;
    const remote = branch?.remote;
    
    // UIの作成
    const quickPick = vscode.window.createQuickPick<
        vscode.QuickPickItem & HasRepository
    >();

    // 1. リモートとローカルブランチをデフォルトのまま使用
    if (remote && branch) {
        quickPick.items.push({
            label: 
        })
    

    // 2. リモートはそのままでローカルブランチを指定

    // 3... リモート一覧から選択（2を除外）


    
