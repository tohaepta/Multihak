import { PrismaService } from "../../shared/prisma/prisma.service";
import { MinioService } from "../../shared/minio/minio.service";
import { CreateGameDto } from "./dto/create-game.dto";
import { UpdateGameDto } from "./dto/update-game.dto";
import { GameResponseDto } from "./dto/game-response.dto";
import { GameWithCheatsResponseDto } from "./dto/game-with-cheats-response.dto";
import { CheatResponseDto } from "../cheats/dto/cheat-response.dto";
export declare class GamesService {
    private readonly prisma;
    private readonly minioService;
    constructor(prisma: PrismaService, minioService: MinioService);
    create(createGameDto: CreateGameDto): Promise<GameResponseDto>;
    findAll(): Promise<GameResponseDto[]>;
    findOne(id: string): Promise<GameResponseDto>;
    findOneWithCheats(id: string): Promise<GameWithCheatsResponseDto>;
    findCheatsByGameId(id: string): Promise<CheatResponseDto[]>;
    findAllWithCheats(): Promise<GameWithCheatsResponseDto[]>;
    search(query: string): Promise<GameWithCheatsResponseDto[]>;
    private mapCheatToResponseDto;
    update(id: string, updateGameDto: UpdateGameDto): Promise<GameResponseDto>;
    private mapToResponseDto;
}
