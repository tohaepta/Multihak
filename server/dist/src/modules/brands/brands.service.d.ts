import { PrismaService } from "../../shared/prisma/prisma.service";
import { CreateBrandDto } from "./dto/create-brand.dto";
import { UpdateBrandDto } from "./dto/update-brand.dto";
import { BrandResponseDto } from "./dto/brand-response.dto";
export declare class BrandsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createBrandDto: CreateBrandDto): Promise<BrandResponseDto>;
    findAll(): Promise<BrandResponseDto[]>;
    findOne(id: string): Promise<BrandResponseDto>;
    update(id: string, updateBrandDto: UpdateBrandDto): Promise<BrandResponseDto>;
    remove(id: string): Promise<void>;
    private mapToResponseDto;
}
