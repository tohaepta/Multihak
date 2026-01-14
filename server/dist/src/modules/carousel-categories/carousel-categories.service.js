"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarouselCategoriesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../shared/prisma/prisma.service");
let CarouselCategoriesService = class CarouselCategoriesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createCarouselCategoryDto) {
        const existingCarouselCategory = await this.prisma.carouselCategory.findFirst({
            where: {
                name: createCarouselCategoryDto.name,
                deletedAt: null,
            },
        });
        if (existingCarouselCategory) {
            throw new common_1.ConflictException(`Carousel category with name "${createCarouselCategoryDto.name}" already exists`);
        }
        const carouselCategory = await this.prisma.carouselCategory.create({
            data: {
                name: createCarouselCategoryDto.name,
            },
        });
        return this.mapToResponseDto(carouselCategory);
    }
    async findAll() {
        const carouselCategories = await this.prisma.carouselCategory.findMany({
            where: { deletedAt: null },
            orderBy: { name: "asc" },
        });
        return carouselCategories.map((carouselCategory) => this.mapToResponseDto(carouselCategory));
    }
    async findOne(id) {
        const carouselCategory = await this.prisma.carouselCategory.findFirst({
            where: { id, deletedAt: null },
        });
        if (!carouselCategory) {
            throw new common_1.NotFoundException(`Carousel category with ID ${id} not found`);
        }
        return this.mapToResponseDto(carouselCategory);
    }
    async update(id, updateCarouselCategoryDto) {
        const existingCarouselCategory = await this.prisma.carouselCategory.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingCarouselCategory) {
            throw new common_1.NotFoundException(`Carousel category with ID ${id} not found`);
        }
        if (updateCarouselCategoryDto.name &&
            updateCarouselCategoryDto.name !== existingCarouselCategory.name) {
            const nameConflict = await this.prisma.carouselCategory.findFirst({
                where: {
                    name: updateCarouselCategoryDto.name,
                    deletedAt: null,
                },
            });
            if (nameConflict) {
                throw new common_1.ConflictException(`Carousel category with name "${updateCarouselCategoryDto.name}" already exists`);
            }
        }
        const carouselCategory = await this.prisma.carouselCategory.update({
            where: { id },
            data: {
                name: updateCarouselCategoryDto.name,
            },
        });
        return this.mapToResponseDto(carouselCategory);
    }
    async remove(id) {
        const existingCarouselCategory = await this.prisma.carouselCategory.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingCarouselCategory) {
            throw new common_1.NotFoundException(`Carousel category with ID ${id} not found`);
        }
        await this.prisma.carouselCategory.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
    mapToResponseDto(carouselCategory) {
        return {
            id: carouselCategory.id,
            name: carouselCategory.name,
            createdAt: carouselCategory.createdAt,
            updatedAt: carouselCategory.updatedAt,
        };
    }
};
exports.CarouselCategoriesService = CarouselCategoriesService;
exports.CarouselCategoriesService = CarouselCategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CarouselCategoriesService);
//# sourceMappingURL=carousel-categories.service.js.map