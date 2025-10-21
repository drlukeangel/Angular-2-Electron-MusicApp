import { Component, OnInit } from '@angular/core';
import { AudioService } from '../../services/audio.service';
import { Track } from '../../models/track.model';

@Component({
  selector: 'app-player',
  templateUrl: './player.component.html',
  styleUrls: ['./player.component.css']
})
export class PlayerComponent implements OnInit {
  currentTrack: Track | null = null;
  isPlaying = false;
  currentTime = 0;
  duration = 0;
  volume = 0.7;

  constructor(private audioService: AudioService) { }

  ngOnInit(): void {
    this.audioService.currentTrack$.subscribe(track => {
      this.currentTrack = track;
    });

    this.audioService.isPlaying$.subscribe(playing => {
      this.isPlaying = playing;
    });

    this.audioService.currentTime$.subscribe(time => {
      this.currentTime = time;
    });

    this.audioService.duration$.subscribe(duration => {
      this.duration = duration;
    });

    this.audioService.volume$.subscribe(volume => {
      this.volume = volume;
    });
  }

  togglePlayPause(): void {
    this.audioService.togglePlayPause();
  }

  onSeek(event: any): void {
    const time = parseFloat(event.target.value);
    this.audioService.seekTo(time);
  }

  onVolumeChange(event: any): void {
    const volume = parseFloat(event.target.value);
    this.audioService.setVolume(volume);
  }

  formatTime(seconds: number): string {
    if (isNaN(seconds)) {
      return '0:00';
    }
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }

  getProgress(): number {
    if (this.duration === 0) {
      return 0;
    }
    return (this.currentTime / this.duration) * 100;
  }
}
