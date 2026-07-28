import { Component, OnInit, signal } from '@angular/core';

import { StatsApi } from '../stats-api';
import { StatsSummary } from '../stats-summary';
import { PlaytimePipe } from '../playtime-pipe';

@Component({
  selector: 'app-dashboard',
  imports: [
    PlaytimePipe
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  summary = signal<StatsSummary>(new StatsSummary(0, 0, 0, undefined, 0));

  constructor(private statsApi: StatsApi) {

  }

  ngOnInit(): void {
    this.statsApi.getSummary().then(summary => {
      this.summary.set(summary);
    });
  }
}
