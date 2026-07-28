import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';

import { StatsSummary } from './stats-summary';

@Injectable({
    providedIn: "root"
})
export class StatsApi {
    private url = "http://localhost:3012/api/stats/summary";

    constructor(private http: HttpClient) {

    }

    getSummary$(): Observable<StatsSummary> {
        return this.http.get<StatsSummary>(this.url);
    }

    getSummary(): Promise<StatsSummary> {
        return firstValueFrom(this.getSummary$());
    }
}
