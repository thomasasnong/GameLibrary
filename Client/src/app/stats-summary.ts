export class StatsSummary {
    totalGames: number;
    totalMinutesPlayed: number;
    averageScore: number;
    mostPlayedGameTitle: string | undefined;
    mostPlayedGameMinutes: number;

    constructor(totalGames: number, totalMinutesPlayed: number, averageScore: number, mostPlayedGameTitle: string | undefined, mostPlayedGameMinutes: number) {
        this.totalGames = totalGames;
        this.totalMinutesPlayed = totalMinutesPlayed;
        this.averageScore = averageScore;
        this.mostPlayedGameTitle = mostPlayedGameTitle;
        this.mostPlayedGameMinutes = mostPlayedGameMinutes;
    }
}
