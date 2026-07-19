export class PlaySession {
    constructor(id, gameId, playedOn, minutesPlayed) {
        this.id = id;
        this.gameId = gameId;
        this.playedOn = playedOn;
        this.minutesPlayed = minutesPlayed;
    }
}