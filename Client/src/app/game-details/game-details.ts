import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Game } from '../game';
import { GameApi } from '../game-api';
import { GameGenre } from '../game-genre';
import { GameStatus } from '../game-status';
import { PlaySession } from '../play-session';
import { PlaySessionApi } from '../play-session-api';

@Component({
  selector: 'app-game-details',
  imports: [],
  templateUrl: './game-details.html',
  styleUrl: './game-details.css',
})
export class GameDetails implements OnInit {
  game = signal<Game>(new Game(0, "", GameGenre.Action, GameStatus.Wishlist));
  playSessions = signal<PlaySession[]>([]);

  constructor(private route: ActivatedRoute, private gameApi: GameApi, private playSessionApi: PlaySessionApi) {

  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"))

    this.gameApi.getGame(id).then(game => {
      this.game.set(game);
    });

    this.playSessionApi.getPlaySessions(id).then(playSessions => {
      this.playSessions.set(playSessions);
    });
  }
}
