import { Component, Input, EventEmitter, Output, signal, computed, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Game } from '../game';
import { GameGenre } from '../game-genre';
import { GameStatus } from '../game-status';
import { PlaytimePipe } from '../playtime-pipe';
import { PlaySession } from '../play-session';
import { PlaySessionApi } from '../play-session-api';

@Component({
  selector: 'app-game-card',
  imports: [
    RouterLink,
    PlaytimePipe
  ],
  templateUrl: './game-card.html',
  styleUrl: './game-card.css',
})
export class GameCard implements OnInit {
  @Input()
  game: Game = new Game(0, "", GameGenre.Action, GameStatus.Wishlist);

  @Output()
  gameDeleted: EventEmitter<number> = new EventEmitter<number>();

  playSessions = signal<PlaySession[]>([]);

  totalMinutesPlayed = computed(() => {
    return this.playSessions().reduce((total, playSession) => total + playSession.minutesPlayed, 0);
  })

  constructor(private playSessionApi: PlaySessionApi) {

  }

  ngOnInit(): void {
    this.playSessionApi.getPlaySessions(this.game.id).then(playSessions => {
      this.playSessions.set(playSessions);
    });
  }

  deleteGame(): void {
    this.gameDeleted.emit(this.game.id);
  }
}
