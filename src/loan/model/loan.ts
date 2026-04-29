import { Client } from "../../client/model/client";
import { Game } from "../../game/model/game";

export class Loan {
    id: number;
    game: Game;
    client: Client;
    startDate: Date;
    endDate: Date;
}
