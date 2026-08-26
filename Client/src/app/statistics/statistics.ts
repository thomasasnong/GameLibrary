import { Component, AfterViewInit, ViewChild, ElementRef, signal } from '@angular/core';
import Chart from 'chart.js/auto';

import { StatsSummary } from '../stats-summary';
import { StatsApi } from '../stats-api';

Chart.defaults.color = '#c7d5e0';
Chart.defaults.borderColor = 'rgba(199, 213, 224, 0.2)';


@Component({
  selector: 'app-statistics',
  imports: [],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css',
})
export class Statistics implements AfterViewInit {
  @ViewChild('statusChart')
  statusChartCanvas: ElementRef<HTMLCanvasElement> | undefined;

  @ViewChild('genreChart')
  genreChartCanvas: ElementRef<HTMLCanvasElement> | undefined;

  @ViewChild('scoreChart')
  scoreChartCanvas: ElementRef<HTMLCanvasElement> | undefined;

  summary = signal<StatsSummary>(new StatsSummary(0, 0, 0, undefined, 0));

  constructor(private statsApi: StatsApi) {

  }

  ngAfterViewInit(): void {
    // ChartJS heeft de canvas-elementen nodig voordat de grafieken gemaakt kunnen worden.
    this.statsApi.getSummary().then(summary => {
      this.summary.set(summary);
      this.createCharts();
    });
  }

  private createStatusChart(): void {
    if (this.statusChartCanvas === undefined) {
      return;
    }

    // ChartJS verwacht aparte arrays voor de labels en de bijhorende waarden.
    const statusNames = Object.keys(this.summary().gamesPerStatus);

    const gameCounts = Object.values(this.summary().gamesPerStatus);

    new Chart(this.statusChartCanvas.nativeElement, 
      {
        type: 'pie',
        data: {
          labels: statusNames,
          datasets: [
            {
              label: 'Aantal games',
              data: gameCounts,
              backgroundColor: [
                '#9b7ede',
                '#4fb3bf',
                '#e5a94d',
                '#5ca86b'
              ],
              borderColor: '#1c1e26',
              borderWidth: 2
            }
          ]
        }
      }
    )
  }

  private createGenreChart(): void {
    if (this.genreChartCanvas === undefined) {
      return;
    }

    // Het object wordt omgezet naar chartdata, lege genres worden verwijderd en er wordt gesorteerd van meeste naar minste speeltijd.
    const genreData = Object.keys(this.summary().minutesPerGenre).map(genre => {
      return {genre: genre, minutes: this.summary().minutesPerGenre[genre]};
    }).filter(genre => genre.minutes > 0).sort((firstGenre, secondGenre) => secondGenre.minutes - firstGenre.minutes);

    const genres = genreData.map(genre => genre.genre);

    const hours = genreData.map(genre => {
      return Math.round((genre.minutes / 60) * 10) / 10;
    });

    new Chart(this.genreChartCanvas.nativeElement,
      {
        type: 'bar',
        data: {
          labels: genres,
          datasets: [
            {
              label: 'Aantal gespeelde uren',
              data: hours,
              backgroundColor: '#66c0f4',
              borderColor: '#549dcf',
              borderWidth: 1
            }
          ]
        },
        options: {
          indexAxis: 'y',
          scales: {
            x: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Uren'
              }
            }
          }
        }
      }
    );
  }

  private createScoreChart(): void {
    if (this.scoreChartCanvas === undefined) {
      return;
    }

    const scores = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

    const gameCounts = scores.map(score => {
      return this.summary().gamesPerScore[score.toString()] || 0;
    });

    new Chart(this.scoreChartCanvas.nativeElement, 
      {
        type: 'bar',
        data: {
          labels: scores,
          datasets: [
            {
              label: 'Aantal games',
              data: gameCounts,
              backgroundColor: '#66c0f4',
              borderColor: '#549dcf',
              borderWidth: 1
            }
          ]
        },
        options: {
          scales: {
            x: {
              title: {
                display: true,
                text: 'Score'
              }
            },
            y: {
              beginAtZero: true,
              ticks: {
                stepSize: 1
              },
              title: {
                display: true,
                text: 'Aantal games'
              }
            }
          }
        }
      }
    );
  }

  private createCharts(): void {
    this.createStatusChart();
    this.createGenreChart();
    this.createScoreChart();
  }
}
