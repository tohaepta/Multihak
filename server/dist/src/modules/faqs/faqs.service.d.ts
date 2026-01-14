import { PrismaService } from "../../shared/prisma/prisma.service";
import { CreateFaqDto } from "./dto/create-faq.dto";
import { UpdateFaqDto } from "./dto/update-faq.dto";
import { FaqResponseDto } from "./dto/faq-response.dto";
export declare class FaqsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createFaqDto: CreateFaqDto): Promise<FaqResponseDto>;
    findAll(): Promise<FaqResponseDto[]>;
    findActive(): Promise<FaqResponseDto[]>;
    findOne(id: string): Promise<FaqResponseDto>;
    update(id: string, updateFaqDto: UpdateFaqDto): Promise<FaqResponseDto>;
    remove(id: string): Promise<void>;
    private mapToResponseDto;
}
