import { PrismaService } from "../../shared/prisma/prisma.service";
import { CreateHomeLinkDto } from "./dto/create-home-link.dto";
import { UpdateHomeLinkDto } from "./dto/update-home-link.dto";
import { HomeLinkResponseDto } from "./dto/home-link-response.dto";
export declare class HomeLinksService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createHomeLinkDto: CreateHomeLinkDto): Promise<HomeLinkResponseDto>;
    findAll(): Promise<HomeLinkResponseDto[]>;
    findActive(): Promise<HomeLinkResponseDto[]>;
    findOne(id: string): Promise<HomeLinkResponseDto>;
    update(id: string, updateHomeLinkDto: UpdateHomeLinkDto): Promise<HomeLinkResponseDto>;
    remove(id: string): Promise<void>;
    private mapToResponseDto;
}
