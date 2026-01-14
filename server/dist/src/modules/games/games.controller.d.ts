import { GamesService } from "./games.service";
import { CreateGameDto } from "./dto/create-game.dto";
import { UpdateGameDto } from "./dto/update-game.dto";
import { GameResponseDto } from "./dto/game-response.dto";
import { GameWithCheatsResponseDto } from "./dto/game-with-cheats-response.dto";
import { CheatResponseDto } from "../cheats/dto/cheat-response.dto";
export declare class GamesController {
    private readonly gamesService;
    constructor(gamesService: GamesService);
    create(createGameDto: CreateGameDto): Promise<GameResponseDto>;
    findAll(): Promise<GameResponseDto[]>;
    findAllWithCheats(): Promise<GameWithCheatsResponseDto[]>;
    search(query: string): Promise<GameWithCheatsResponseDto[]>;
    findOne(id: string): Promise<GameResponseDto>;
    findOneWithCheats(id: string): Promise<GameWithCheatsResponseDto>;
    findCheatsByGameId(id: string): Promise<CheatResponseDto[]>;
    update(id: string, updateGameDto: UpdateGameDto): Promise<GameResponseDto>;
}
