export class StatsSummary {
    totalGames: number;
    totalMinutesPlayed: number;
    averageScore: number;
    mostPlayedGameTitle: string | undefined;
    mostPlayedGameMinutes: number;
    gamesPerStatus: {[status: string]: number};
    minutesPerGenre: {[genre: string]: number};
    gamesPerScore: {[score: string]: number};

    constructor(totalGames: number, totalMinutesPlayed: number, averageScore: number, mostPlayedGameTitle: string | undefined, mostPlayedGameMinutes: number, gamesPerStatus: { [status: string]: number } = {}, minutesPerGenre: {[genre: string]: number} = {}, gamesPerScore: {[score: string]: number} = {}) {
        this.totalGames = totalGames;
        this.totalMinutesPlayed = totalMinutesPlayed;
        this.averageScore = averageScore;
        this.mostPlayedGameTitle = mostPlayedGameTitle;
        this.mostPlayedGameMinutes = mostPlayedGameMinutes;
        this.gamesPerStatus = gamesPerStatus;
        this.minutesPerGenre = minutesPerGenre;
        this.gamesPerScore = gamesPerScore;
    }
}
