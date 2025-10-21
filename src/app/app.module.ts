import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { PlayerComponent } from './components/player/player.component';
import { PlaylistComponent } from './components/playlist/playlist.component';
import { LibraryComponent } from './components/library/library.component';

import { AudioService } from './services/audio.service';
import { PlaylistService } from './services/playlist.service';
import { ElectronService } from './services/electron.service';

@NgModule({
  declarations: [
    AppComponent,
    PlayerComponent,
    PlaylistComponent,
    LibraryComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule
  ],
  providers: [
    AudioService,
    PlaylistService,
    ElectronService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
