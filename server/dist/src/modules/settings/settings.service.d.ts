import { PrismaService } from "../../shared/prisma/prisma.service";
import { MinioService } from "../../shared/minio/minio.service";
import { UpdateSettingsDto } from "./dto/update-settings.dto";
import { SettingsResponseDto } from "./dto/settings-response.dto";
export declare class SettingsService {
    private readonly prisma;
    private readonly minioService;
    constructor(prisma: PrismaService, minioService: MinioService);
    getSettings(): Promise<SettingsResponseDto>;
    updateSettings(updateSettingsDto: UpdateSettingsDto): Promise<SettingsResponseDto>;
    private mapToResponseDto;
}
