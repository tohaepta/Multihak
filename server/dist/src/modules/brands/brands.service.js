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
exports.BrandsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../shared/prisma/prisma.service");
let BrandsService = class BrandsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createBrandDto) {
        const existingBrand = await this.prisma.brand.findFirst({
            where: {
                name: createBrandDto.name,
                deletedAt: null,
            },
        });
        if (existingBrand) {
            throw new common_1.ConflictException(`Brand with name "${createBrandDto.name}" already exists`);
        }
        const brand = await this.prisma.brand.create({
            data: {
                name: createBrandDto.name,
            },
        });
        return this.mapToResponseDto(brand);
    }
    async findAll() {
        const brands = await this.prisma.brand.findMany({
            where: { deletedAt: null },
            orderBy: { name: "asc" },
        });
        return brands.map((brand) => this.mapToResponseDto(brand));
    }
    async findOne(id) {
        const brand = await this.prisma.brand.findFirst({
            where: { id, deletedAt: null },
        });
        if (!brand) {
            throw new common_1.NotFoundException(`Brand with ID ${id} not found`);
        }
        return this.mapToResponseDto(brand);
    }
    async update(id, updateBrandDto) {
        const existingBrand = await this.prisma.brand.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingBrand) {
            throw new common_1.NotFoundException(`Brand with ID ${id} not found`);
        }
        if (updateBrandDto.name && updateBrandDto.name !== existingBrand.name) {
            const nameConflict = await this.prisma.brand.findFirst({
                where: {
                    name: updateBrandDto.name,
                    deletedAt: null,
                },
            });
            if (nameConflict) {
                throw new common_1.ConflictException(`Brand with name "${updateBrandDto.name}" already exists`);
            }
        }
        const brand = await this.prisma.brand.update({
            where: { id },
            data: {
                name: updateBrandDto.name,
            },
        });
        return this.mapToResponseDto(brand);
    }
    async remove(id) {
        const existingBrand = await this.prisma.brand.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingBrand) {
            throw new common_1.NotFoundException(`Brand with ID ${id} not found`);
        }
        await this.prisma.brand.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
    mapToResponseDto(brand) {
        return {
            id: brand.id,
            name: brand.name,
            createdAt: brand.createdAt,
            updatedAt: brand.updatedAt,
        };
    }
};
exports.BrandsService = BrandsService;
exports.BrandsService = BrandsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BrandsService);
//# sourceMappingURL=brands.service.js.map