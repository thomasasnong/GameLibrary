import { Component, OnInit, signal } from '@angular/core';

import { Game } from '../game';
import { GameApi } from '../game-api';

@Component({
  selector: 'app-game-library',
  imports: [],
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
}
