import { TFile, WorkspaceLeaf } from 'obsidian';
import { DvPage, expandPage } from './fileUtils';
import { getAPI } from 'obsidian-dataview';
import FileLinksHelperPlugin from '../main';

export const getCurrentOpenFile = (plugin: FileLinksHelperPlugin) : DvPage | undefined => {
  const mostRecent = plugin.app.workspace.getActiveFile();
  if (mostRecent) {
    const path = mostRecent.path;
    const nfcPath = path.normalize('NFC');
    const nfdPath = path.normalize('NFD');
    const api = getAPI();
    const page = api.page(path) ?? api.page(nfcPath) ?? api.page(nfdPath);
    expandPage(page, plugin.settings)
    return page;
  }
  return undefined;
};


export const getFileFromLeaf = (leaf: WorkspaceLeaf | undefined, plugin: FileLinksHelperPlugin): DvPage | undefined  =>{
  if (!leaf) {
    const page = getCurrentOpenFile(plugin);
    return page;
  }

  if (leaf.view.getViewType() === 'markdown') {
    if ('file' in leaf.view && (leaf.view as any).file instanceof TFile) {
      const file = (leaf.view as any).file;
      const path = file.path;
      const nfcPath = path.normalize('NFC');
      const nfdPath = path.normalize('NFD');
      const api = getAPI();
      const page = api.page(path) ?? api.page(nfcPath) ?? api.page(nfdPath);
      expandPage(page, plugin.settings)
      return page;
    }
  }
  return undefined;
}