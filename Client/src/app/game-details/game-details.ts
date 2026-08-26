import { Component, OnInit, signal, ElementRef, ViewChild, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Game } from '../game';
import { GameApi } from '../game-api';
import { GameGenre } from '../game-genre';
import { GameStatus } from '../game-status';
import { PlaySession } from '../play-session';
import { PlaySessionApi } from '../play-session-api';
import { PlaySessionForm } from '../play-session-form/play-session-form';
import { DatePipe } from '@angular/common';
import { PlaytimePipe } from '../playtime-pipe';

@Component({
  selector: 'app-game-details',
  imports: [
    PlaySessionForm,
    RouterLink,
    DatePipe,
    PlaytimePipe
  ],
  templateUrl: './game-details.html',
  styleUrl: './game-details.css',
})
export class GameDetails implements OnInit {
  game = signal<Game>(new Game(0, "", GameGenre.Action, GameStatus.Wishlist));
  playSessions = signal<PlaySession[]>([]);
  playSessionFormValue = signal<PlaySession>(new PlaySession(0, 0, '', 30));

  totalMinutesPlayed = computed(() => {
    return this.playSessions().reduce((total, playSession) => total + playSession.minutesPlayed, 0);
  });

  @ViewChild("playSessionDialog")
  playSessionDialog: ElementRef<HTMLDialogElement> | undefined;

  constructor(private route: ActivatedRoute, private gameApi: GameApi, private playSessionApi: PlaySessionApi) {

  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));

    this.gameApi.getGame(id).then(game => {
      this.game.set(game);
    });

    this.playSessionApi.getPlaySessions(id).then(playSessions => {
      this.playSessions.set(playSessions);
    });
  }

  openAddPlaySessionDialog(): void {
    this.playSessionFormValue.set(new PlaySession(0, this.game().id, '', 30));

    this.playSessionDialog?.nativeElement.showModal();
  }

  openEditPlaySessionDialog(playSession: PlaySession): void {
    // Werk met een kopie zodat wijzigingen pas zichtbaar worden na opslaan.
    this.playSessionFormValue.set(new PlaySession(playSession.id, playSession.gameId, playSession.playedOn, playSession.minutesPlayed));

    this.playSessionDialog?.nativeElement.showModal();
  }

  closePlaySessionDialog(): void {
    this.playSessionDialog?.nativeElement.close();
  }

  savePlaySession(playSession: PlaySession): void {
    if (playSession.id === 0) {
      this.playSessionApi.addPlaySession(playSession.gameId, playSession.playedOn, playSession.minutesPlayed).then(addedPlaySession => {
        this.playSessions.update(playSessions => [
        ...playSessions, addedPlaySession
        ]);

        this.closePlaySessionDialog();
      });
    } else {
      this.playSessionApi.updatePlaySession(playSession).then(updatedPlaySession => {
        this.playSessions.update(playSessions => playSessions.map(currentPlaySession => {
          if (currentPlaySession.id === updatedPlaySession.id) {
            return updatedPlaySession;
          }

          return currentPlaySession;
        }));

        this.closePlaySessionDialog();
      });
    }
  }

  deletePlaySession(id: number): void {
    const confirmed = confirm("Ben je zeker dat je deze speelsessie wilt verwijderen?");

    if (!confirmed) {
      return;
    }

    this.playSessionApi.deletePlaySession(id).then(() => {
      this.playSessions.update(playSessions => playSessions.filter(playSession => playSession.id !== id));
    });
  }
}
