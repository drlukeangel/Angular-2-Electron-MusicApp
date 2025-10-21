import { Component, OnInit } from '@angular/core';
import { PlaylistService } from '../../services/playlist.service';
import { AudioService } from '../../services/audio.service';
import { Track } from '../../models/track.model';

@Component({
  selector: 'app-playlist',
  templateUrl: './playlist.component.html',
  styleUrls: ['./playlist.component.css']
})
export class PlaylistComponent implements OnInit {
  tracks: Track[] = [];
  currentTrack: Track | null = null;

  constructor(
    private playlistService: PlaylistService,
    private audioService: AudioService
  ) { }

  ngOnInit(): void {
    this.playlistService.currentPlaylist$.subscribe(tracks => {
      this.tracks = tracks;
    });

    this.audioService.currentTrack$.subscribe(track => {
      this.currentTrack = track;
    });
  }

  playTrack(track: Track): void {
    this.audioService.loadTrack(track);
    this.audioService.play();
  }

  removeTrack(track: Track): void {
    this.playlistService.removeTrack(track.id);
  }

  clearPlaylist(): void {
    this.playlistService.clearPlaylist();
  }

  isCurrentTrack(track: Track): boolean {
    return this.currentTrack?.id === track.id;
  }

  formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }
}
