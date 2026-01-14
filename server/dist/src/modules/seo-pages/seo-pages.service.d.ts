import { PrismaService } from "../../shared/prisma/prisma.service";
import { UpdateSeoPageDto } from "./dto/update-seo-page.dto";
import { SeoPageResponseDto } from "./dto/seo-page-response.dto";
export declare class SeoPagesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private parsePageType;
    findByPageType(pageType: string): Promise<SeoPageResponseDto | null>;
    upsertByPageType(pageType: string, updateSeoPageDto: UpdateSeoPageDto): Promise<SeoPageResponseDto>;
    findAll(): Promise<SeoPageResponseDto[]>;
    private mapToResponseDto;
}
