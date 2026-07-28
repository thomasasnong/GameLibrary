import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Game } from '../game';
import { GameApi } from '../game-api';
import { GameCard } from '../game-card/game-card';

@Component({
  selector: 'app-game-library',
  imports: [
    GameCard,
    RouterLink
  ],
  templateUrl: './game-library.html',
  styleUrl: './game-library.css',
})
export class GameLibrary implements OnInit {
  games = signal<Game[]>([]);

  constructor(private gameApi: GameApi) {

  }

  ngOnInit(): void {
    this.gameApi.getGames().then(games => {
      this.games.set(games);
    });
  }

  deleteGame(id: number): void {
    const confirmed = confirm("Ben je zeker dat je deze game wilt verwijderen?");

    if (!confirmed) {
      return;
    }

    this.gameApi.deleteGame(id).then(() => {
      this.games.update(games => games.filter(game => game.id !== id));
    });
  }
}
