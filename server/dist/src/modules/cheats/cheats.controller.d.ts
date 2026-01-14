import { CheatsService } from "./cheats.service";
import { CreateCheatDto } from "./dto/create-cheat.dto";
import { UpdateCheatDto } from "./dto/update-cheat.dto";
import { BulkUpdateCheatStatusDto } from "./dto/bulk-update-cheat-status.dto";
import { ReorderCheatsDto } from "./dto/reorder-cheats.dto";
import { CheatResponseDto } from "./dto/cheat-response.dto";
export declare class CheatsController {
    private readonly cheatsService;
    constructor(cheatsService: CheatsService);
    create(createCheatDto: CreateCheatDto): Promise<CheatResponseDto>;
    findAll(): Promise<CheatResponseDto[]>;
    bulkUpdateStatus(bulkUpdateDto: BulkUpdateCheatStatusDto): Promise<CheatResponseDto[]>;
    reorderCheats(reorderDto: ReorderCheatsDto): Promise<CheatResponseDto[]>;
    findOne(id: string): Promise<CheatResponseDto>;
    update(id: string, updateCheatDto: UpdateCheatDto): Promise<CheatResponseDto>;
    remove(id: string): Promise<void>;
    duplicate(id: string): Promise<CheatResponseDto>;
}
