import { Component, Input, EventEmitter, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Game } from '../game';
import { GameGenre } from '../game-genre';
import { GameStatus } from '../game-status';

@Component({
  selector: 'app-game-card',
  imports: [
    RouterLink
  ],
  templateUrl: './game-card.html',
  styleUrl: './game-card.css',
})
export class GameCard {
  @Input()
  game: Game = new Game(0, "", GameGenre.Action, GameStatus.Wishlist);

  @Output()
  gameDeleted: EventEmitter<number> = new EventEmitter<number>();

  deleteGame(): void {
    this.gameDeleted.emit(this.game.id);
  }
}
