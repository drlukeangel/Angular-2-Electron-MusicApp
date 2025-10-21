import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ElectronService {
  private ipcRenderer: any;
  public isElectron: boolean;

  constructor() {
    this.isElectron = this.checkElectron();
    if (this.isElectron) {
      this.ipcRenderer = (window as any).require('electron').ipcRenderer;
    }
  }

  private checkElectron(): boolean {
    return !!(window && (window as any).process && (window as any).process.type);
  }

  async openFileDialog(): Promise<string[]> {
    if (!this.isElectron) {
      return [];
    }
    return await this.ipcRenderer.invoke('open-file-dialog');
  }

  async openFolderDialog(): Promise<string> {
    if (!this.isElectron) {
      return '';
    }
    return await this.ipcRenderer.invoke('open-folder-dialog');
  }

  async getFilesInFolder(folderPath: string): Promise<string[]> {
    if (!this.isElectron) {
      return [];
    }
    return await this.ipcRenderer.invoke('get-files-in-folder', folderPath);
  }

  async savePlaylist(playlist: any): Promise<any> {
    if (!this.isElectron) {
      return { success: false };
    }
    return await this.ipcRenderer.invoke('save-playlist', playlist);
  }

  async loadPlaylist(): Promise<any> {
    if (!this.isElectron) {
      return { success: false };
    }
    return await this.ipcRenderer.invoke('load-playlist');
  }
}
