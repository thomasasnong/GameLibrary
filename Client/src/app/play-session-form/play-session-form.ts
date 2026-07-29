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
  playSession: PlaySession = new PlaySession(0, 0, '', 30);

  @Output()
  playSessionSubmitted: EventEmitter<PlaySession> = new EventEmitter<PlaySession>();

  onSubmit(): void {
    const playSession = new PlaySession(this.playSession.id, this.playSession.gameId, this.playSession.playedOn, this.playSession.minutesPlayed);

    this.playSessionSubmitted.emit(playSession);
  }
}
