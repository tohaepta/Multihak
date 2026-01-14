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
exports.HomeLinksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../shared/prisma/prisma.service");
let HomeLinksService = class HomeLinksService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createHomeLinkDto) {
        const homeLink = await this.prisma.homeLink.create({
            data: {
                title: createHomeLinkDto.title,
                url: createHomeLinkDto.url,
                description: createHomeLinkDto.description,
                isActive: createHomeLinkDto.isActive ?? true,
                sortOrder: createHomeLinkDto.sortOrder ?? 0,
            },
        });
        return this.mapToResponseDto(homeLink);
    }
    async findAll() {
        const homeLinks = await this.prisma.homeLink.findMany({
            where: { deletedAt: null },
            orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        });
        return homeLinks.map((homeLink) => this.mapToResponseDto(homeLink));
    }
    async findActive() {
        const homeLinks = await this.prisma.homeLink.findMany({
            where: {
                deletedAt: null,
                isActive: true,
            },
            orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        });
        return homeLinks.map((homeLink) => this.mapToResponseDto(homeLink));
    }
    async findOne(id) {
        const homeLink = await this.prisma.homeLink.findFirst({
            where: { id, deletedAt: null },
        });
        if (!homeLink) {
            throw new common_1.NotFoundException(`Home link with ID ${id} not found`);
        }
        return this.mapToResponseDto(homeLink);
    }
    async update(id, updateHomeLinkDto) {
        const existingHomeLink = await this.prisma.homeLink.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingHomeLink) {
            throw new common_1.NotFoundException(`Home link with ID ${id} not found`);
        }
        const homeLink = await this.prisma.homeLink.update({
            where: { id },
            data: {
                title: updateHomeLinkDto.title,
                url: updateHomeLinkDto.url,
                description: updateHomeLinkDto.description,
                isActive: updateHomeLinkDto.isActive,
                sortOrder: updateHomeLinkDto.sortOrder,
            },
        });
        return this.mapToResponseDto(homeLink);
    }
    async remove(id) {
        const existingHomeLink = await this.prisma.homeLink.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingHomeLink) {
            throw new common_1.NotFoundException(`Home link with ID ${id} not found`);
        }
        await this.prisma.homeLink.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
    mapToResponseDto(homeLink) {
        return {
            id: homeLink.id,
            title: homeLink.title,
            url: homeLink.url,
            description: homeLink.description,
            isActive: homeLink.isActive,
            sortOrder: homeLink.sortOrder,
            createdAt: homeLink.createdAt,
            updatedAt: homeLink.updatedAt,
        };
    }
};
exports.HomeLinksService = HomeLinksService;
exports.HomeLinksService = HomeLinksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HomeLinksService);
//# sourceMappingURL=home-links.service.js.map