import { PrismaService } from "../../shared/prisma/prisma.service";
import { CreateCarouselCategoryDto } from "./dto/create-carousel-category.dto";
import { UpdateCarouselCategoryDto } from "./dto/update-carousel-category.dto";
import { CarouselCategoryResponseDto } from "./dto/carousel-category-response.dto";
export declare class CarouselCategoriesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createCarouselCategoryDto: CreateCarouselCategoryDto): Promise<CarouselCategoryResponseDto>;
    findAll(): Promise<CarouselCategoryResponseDto[]>;
    findOne(id: string): Promise<CarouselCategoryResponseDto>;
    update(id: string, updateCarouselCategoryDto: UpdateCarouselCategoryDto): Promise<CarouselCategoryResponseDto>;
    remove(id: string): Promise<void>;
    private mapToResponseDto;
}
