import { CarouselCategoriesService } from "./carousel-categories.service";
import { CreateCarouselCategoryDto } from "./dto/create-carousel-category.dto";
import { UpdateCarouselCategoryDto } from "./dto/update-carousel-category.dto";
import { CarouselCategoryResponseDto } from "./dto/carousel-category-response.dto";
export declare class CarouselCategoriesController {
    private readonly carouselCategoriesService;
    constructor(carouselCategoriesService: CarouselCategoriesService);
    create(createCarouselCategoryDto: CreateCarouselCategoryDto): Promise<CarouselCategoryResponseDto>;
    findAll(): Promise<CarouselCategoryResponseDto[]>;
    findOne(id: string): Promise<CarouselCategoryResponseDto>;
    update(id: string, updateCarouselCategoryDto: UpdateCarouselCategoryDto): Promise<CarouselCategoryResponseDto>;
    remove(id: string): Promise<void>;
}
