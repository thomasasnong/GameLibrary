import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';

import { PlaySession } from './play-session';

@Injectable({
    providedIn: "root"
})
export class PlaySessionApi {
    private url = "http://localhost:3012/api/games";

    constructor(private http: HttpClient) {

    }

    getPlaySessions$(gameId: number): Observable<PlaySession[]> {
        return this.http.get<PlaySession[]>(`${this.url}/${gameId}/sessions`);
    }

    getPlaySessions(gameId: number): Promise<PlaySession[]> {
        return firstValueFrom(this.getPlaySessions$(gameId));
    }
}
