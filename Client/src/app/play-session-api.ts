import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';

import { PlaySession } from './play-session';

@Injectable({
    providedIn: "root"
})
export class PlaySessionApi {
    private url = "http://localhost:3012/api/games";

    private sessionUrl = "http://localhost:3012/api/sessions";

    constructor(private http: HttpClient) {

    }

    getPlaySessions$(gameId: number): Observable<PlaySession[]> {
        return this.http.get<PlaySession[]>(`${this.url}/${gameId}/sessions`);
    }

    getPlaySessions(gameId: number): Promise<PlaySession[]> {
        return firstValueFrom(this.getPlaySessions$(gameId));
    }

    addPlaySession$(gameId: number, playedOn: string, minutesPlayed: number): Observable<PlaySession> {
        return this.http.post<PlaySession>(`${this.url}/${gameId}/sessions`, {playedOn: playedOn, minutesPlayed: minutesPlayed});
    }

    addPlaySession(gameId: number, playedOn: string, minutesPlayed: number): Promise<PlaySession> {
        return firstValueFrom(this.addPlaySession$(gameId, playedOn, minutesPlayed));
    }

    updatePlaySession$(playSession: PlaySession): Observable<PlaySession> {
        return this.http.put<PlaySession>(`${this.sessionUrl}/${playSession.id}`, {playedOn: playSession.playedOn, minutesPlayed: playSession.minutesPlayed});
    }

    updatePlaySession(playSession: PlaySession): Promise<PlaySession> {
        return firstValueFrom(this.updatePlaySession$(playSession));
    }

    deletePlaySession$(id: number): Observable<void> {
        return this.http.delete<void>(`${this.sessionUrl}/${id}`);
    }

    deletePlaySession(id: number): Promise<void> {
        return firstValueFrom(this.deletePlaySession$(id));
    }
}
