export class PlaySession {
    id: number;
    gameId: number;
    playedOn: string;
    minutesPlayed: number;

    constructor(id: number, gameId: number, playedOn: string, minutesPlayed: number) {
        this.id = id;
        this.gameId = gameId;
        this.playedOn = playedOn;
        this.minutesPlayed = minutesPlayed;
    }
}
