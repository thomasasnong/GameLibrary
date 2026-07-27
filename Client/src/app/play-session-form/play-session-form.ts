import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { PlaySession } from '../play-session';

@Component({
  selector: 'app-play-session-form',
  imports: [
    FormsModule
  ],
  templateUrl: './play-session-form.html',
  styleUrl: './play-session-form.css',
})
export class PlaySessionForm {
  @Input()
  gameId: number = 0;

  @Output()
  playSessionSubmitted: EventEmitter<PlaySession> = new EventEmitter<PlaySession>();

  playedOn: string = "";
  minutesPlayed: number = 30;

  onSubmit(): void {
    const playSession = new PlaySession(0, this.gameId, this.playedOn, this.minutesPlayed);

    this.playSessionSubmitted.emit(playSession);
  }
}
