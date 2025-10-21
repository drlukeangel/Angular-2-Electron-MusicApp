import { Component, OnInit } from '@angular/core';
import { ElectronService } from '../../services/electron.service';
import { PlaylistService } from '../../services/playlist.service';
import { Track } from '../../models/track.model';

@Component({
  selector: 'app-library',
  templateUrl: './library.component.html',
  styleUrls: ['./library.component.css']
})
export class LibraryComponent implements OnInit {
  constructor(
    private electronService: ElectronService,
    private playlistService: PlaylistService
  ) { }

  ngOnInit(): void {
  }

  async addFiles(): Promise<void> {
    const filePaths = await this.electronService.openFileDialog();
    if (filePaths && filePaths.length > 0) {
      const tracks = this.createTracksFromFiles(filePaths);
      this.playlistService.addTracks(tracks);
    }
  }

  async addFolder(): Promise<void> {
    const folderPath = await this.electronService.openFolderDialog();
    if (folderPath) {
      const filePaths = await this.electronService.getFilesInFolder(folderPath);
      if (filePaths && filePaths.length > 0) {
        const tracks = this.createTracksFromFiles(filePaths);
        this.playlistService.addTracks(tracks);
      }
    }
  }

  async savePlaylist(): Promise<void> {
    const currentPlaylist = this.playlistService.getCurrentPlaylist();
    const result = await this.electronService.savePlaylist({
      tracks: currentPlaylist,
      createdAt: new Date()
    });
    if (result.success) {
      console.log('Playlist saved successfully');
    }
  }

  async loadPlaylist(): Promise<void> {
    const result = await this.electronService.loadPlaylist();
    if (result.success && result.data && result.data.tracks) {
      this.playlistService.addTracks(result.data.tracks);
    }
  }

  private createTracksFromFiles(filePaths: string[]): Track[] {
    return filePaths.map(filePath => {
      const fileName = this.getFileName(filePath);
      return {
        id: this.generateId(),
        title: fileName,
        artist: 'Unknown Artist',
        album: 'Unknown Album',
        duration: 0,
        filePath: filePath
      };
    });
  }

  private getFileName(filePath: string): string {
    const parts = filePath.replace(/\\/g, '/').split('/');
    const fileName = parts[parts.length - 1];
    return fileName.replace(/\.[^/.]+$/, '');
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
