import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Track, Playlist } from '../models/track.model';

@Injectable({
  providedIn: 'root'
})
export class PlaylistService {
  private currentPlaylistSubject = new BehaviorSubject<Track[]>([]);
  private playlistsSubject = new BehaviorSubject<Playlist[]>([]);

  public currentPlaylist$: Observable<Track[]> = this.currentPlaylistSubject.asObservable();
  public playlists$: Observable<Playlist[]> = this.playlistsSubject.asObservable();

  constructor() {
    this.loadFromLocalStorage();
  }

  addTrack(track: Track): void {
    const currentPlaylist = this.currentPlaylistSubject.value;
    this.currentPlaylistSubject.next([...currentPlaylist, track]);
    this.saveToLocalStorage();
  }

  addTracks(tracks: Track[]): void {
    const currentPlaylist = this.currentPlaylistSubject.value;
    this.currentPlaylistSubject.next([...currentPlaylist, ...tracks]);
    this.saveToLocalStorage();
  }

  removeTrack(trackId: string): void {
    const currentPlaylist = this.currentPlaylistSubject.value;
    const filtered = currentPlaylist.filter(t => t.id !== trackId);
    this.currentPlaylistSubject.next(filtered);
    this.saveToLocalStorage();
  }

  clearPlaylist(): void {
    this.currentPlaylistSubject.next([]);
    this.saveToLocalStorage();
  }

  getCurrentPlaylist(): Track[] {
    return this.currentPlaylistSubject.value;
  }

  createPlaylist(name: string): Playlist {
    const playlist: Playlist = {
      id: this.generateId(),
      name,
      tracks: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const playlists = this.playlistsSubject.value;
    this.playlistsSubject.next([...playlists, playlist]);
    this.saveToLocalStorage();
    return playlist;
  }

  deletePlaylist(playlistId: string): void {
    const playlists = this.playlistsSubject.value;
    const filtered = playlists.filter(p => p.id !== playlistId);
    this.playlistsSubject.next(filtered);
    this.saveToLocalStorage();
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('currentPlaylist', JSON.stringify(this.currentPlaylistSubject.value));
    localStorage.setItem('playlists', JSON.stringify(this.playlistsSubject.value));
  }

  private loadFromLocalStorage(): void {
    const currentPlaylist = localStorage.getItem('currentPlaylist');
    const playlists = localStorage.getItem('playlists');

    if (currentPlaylist) {
      this.currentPlaylistSubject.next(JSON.parse(currentPlaylist));
    }

    if (playlists) {
      this.playlistsSubject.next(JSON.parse(playlists));
    }
  }
}
