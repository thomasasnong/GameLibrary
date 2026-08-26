import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Game } from '../game';
import { GameApi } from '../game-api';
import { GameGenre } from '../game-genre';
import { GameStatus } from '../game-status';

@Component({
  selector: 'app-game-form',
  imports: [
    FormsModule
  ],
  templateUrl: './game-form.html',
  styleUrl: './game-form.css',
})
export class GameForm implements OnInit {
  id = signal(0);
  title = signal("");
  genre = signal<GameGenre>(GameGenre.Action);
  status = signal<GameStatus>(GameStatus.Wishlist);
  score = signal<number | undefined>(undefined);

  isEditMode = signal(false);
  // De oorspronkelijke status wordt bijgehouden om enkel bij een wijziging naar Wishlist om bevestiging te vragen.
  originalStatus: GameStatus = GameStatus.Wishlist;

  genres: GameGenre[] = [
    GameGenre.Action,
    GameGenre.Adventure,
    GameGenre.RPG,
    GameGenre.Simulation,
    GameGenre.Strategy,
    GameGenre.Sports,
    GameGenre.Puzzle,
    GameGenre.Horror
  ];

  statuses: GameStatus[] = [
    GameStatus.Wishlist,
    GameStatus.Gekocht,
    GameStatus.Bezig,
    GameStatus.Uitgespeeld
  ];

  scores: number[] =[
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10
  ];

  constructor(private route: ActivatedRoute, private router: Router, private gameApi: GameApi) {

  }

  ngOnInit(): void {
    const idParameter = this.route.snapshot.paramMap.get("id");

    if (idParameter !== null) {
      const id = Number(idParameter);

      this.isEditMode.set(true);

      this.gameApi.getGame(id).then(game => {
        this.id.set(game.id);
        this.title.set(game.title);
        this.genre.set(game.genre);
        this.status.set(game.status);
        this.score.set(game.score);

        this.originalStatus = game.status;
      });
    }
  }

  saveGame(): void {
    if (this.isEditMode() && this.originalStatus !== GameStatus.Wishlist && this.status() === GameStatus.Wishlist) {
      const confirmed = confirm("Wanneer je een game naar Wishlist wijzigt, worden alle bijhorende speelsessies verwijderd. Ben je zeker?");

      if (!confirmed) {
        return;
      }
    }

    // Wishlist-games mogen geen score hebben.
    const selectedScore = this.status() === GameStatus.Wishlist ? undefined : this.score();

    const game = new Game(this.id(), this.title(), this.genre(), this.status(), selectedScore);

    if (this.isEditMode()) {
      this.gameApi.updateGame(game).then(updatedGame => {
        this.router.navigate(["/games", updatedGame.id]);
      });
    } else {
      this.gameApi.addGame(game).then(addedGame => {
        this.router.navigate(["/games", addedGame.id]);
      });
    }
  }

  cancel(): void {
    if (this.isEditMode()) {
      this.router.navigate(["/games", this.id()]);
    } else {
      this.router.navigate(["/games"]);
    }
  }
}
