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
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../shared/prisma/prisma.service");
let CategoriesService = class CategoriesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createCategoryDto) {
        const existingCategory = await this.prisma.category.findFirst({
            where: {
                name: createCategoryDto.name,
                deletedAt: null,
            },
        });
        if (existingCategory) {
            throw new common_1.ConflictException(`Category with name "${createCategoryDto.name}" already exists`);
        }
        const category = await this.prisma.category.create({
            data: {
                name: createCategoryDto.name,
            },
        });
        return this.mapToResponseDto(category);
    }
    async findAll() {
        const categories = await this.prisma.category.findMany({
            where: { deletedAt: null },
            orderBy: { name: "asc" },
        });
        return categories.map((category) => this.mapToResponseDto(category));
    }
    async findOne(id) {
        const category = await this.prisma.category.findFirst({
            where: { id, deletedAt: null },
        });
        if (!category) {
            throw new common_1.NotFoundException(`Category with ID ${id} not found`);
        }
        return this.mapToResponseDto(category);
    }
    async update(id, updateCategoryDto) {
        const existingCategory = await this.prisma.category.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingCategory) {
            throw new common_1.NotFoundException(`Category with ID ${id} not found`);
        }
        if (updateCategoryDto.name && updateCategoryDto.name !== existingCategory.name) {
            const nameConflict = await this.prisma.category.findFirst({
                where: {
                    name: updateCategoryDto.name,
                    deletedAt: null,
                },
            });
            if (nameConflict) {
                throw new common_1.ConflictException(`Category with name "${updateCategoryDto.name}" already exists`);
            }
        }
        const category = await this.prisma.category.update({
            where: { id },
            data: {
                name: updateCategoryDto.name,
            },
        });
        return this.mapToResponseDto(category);
    }
    async remove(id) {
        const existingCategory = await this.prisma.category.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingCategory) {
            throw new common_1.NotFoundException(`Category with ID ${id} not found`);
        }
        await this.prisma.category.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
    mapToResponseDto(category) {
        return {
            id: category.id,
            name: category.name,
            createdAt: category.createdAt,
            updatedAt: category.updatedAt,
        };
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map