import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';

import { Game } from './game';

@Injectable({
    providedIn: "root"
})
export class GameApi {
    private url = "http://localhost:3012/api/games";

    constructor(private http: HttpClient) {

    }

    getGames$(): Observable<Game[]> {
        return this.http.get<Game[]>(this.url);
    }

    getGames(): Promise<Game[]> {
        return firstValueFrom(this.getGames$());
    }

    getGame$(id: number): Observable<Game> {
        return this.http.get<Game>(`${this.url}/${id}`);
    }

    getGame(id: number): Promise<Game> {
        return firstValueFrom(this.getGame$(id));
    }

    addGame$(game: Game): Observable<Game> {
        return this.http.post<Game>(this.url, game);
    }

    addGame(game: Game): Promise<Game> {
        return firstValueFrom(this.addGame$(game));
    }

    updateGame$(game: Game): Observable<Game> {
        return this.http.put<Game>(`${this.url}/${game.id}`, game);
    }

    updateGame(game: Game): Promise<Game> {
        return firstValueFrom(this.updateGame$(game));
    }

    deleteGame$(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }

    deleteGame(id: number): Promise<void> {
        return firstValueFrom(this.deleteGame$(id));
    }
}
