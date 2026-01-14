import { PrismaService } from "../../shared/prisma/prisma.service";
import { MinioService } from "../../shared/minio/minio.service";
import { CreateCheatDto } from "./dto/create-cheat.dto";
import { UpdateCheatDto } from "./dto/update-cheat.dto";
import { BulkUpdateCheatStatusDto } from "./dto/bulk-update-cheat-status.dto";
import { CheatResponseDto } from "./dto/cheat-response.dto";
export declare class CheatsService {
    private readonly prisma;
    private readonly minioService;
    constructor(prisma: PrismaService, minioService: MinioService);
    create(createCheatDto: CreateCheatDto): Promise<CheatResponseDto>;
    findAll(): Promise<CheatResponseDto[]>;
    findOne(id: string): Promise<CheatResponseDto>;
    update(id: string, updateCheatDto: UpdateCheatDto): Promise<CheatResponseDto>;
    remove(id: string): Promise<void>;
    duplicate(id: string): Promise<CheatResponseDto>;
    bulkUpdateStatus(bulkUpdateDto: BulkUpdateCheatStatusDto): Promise<CheatResponseDto[]>;
    reorderCheats(cheatIds: string[]): Promise<CheatResponseDto[]>;
    private mapToResponseDto;
}
