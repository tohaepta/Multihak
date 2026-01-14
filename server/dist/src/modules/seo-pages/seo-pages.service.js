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
exports.SeoPagesService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../../shared/prisma/prisma.service");
let SeoPagesService = class SeoPagesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    parsePageType(pageType) {
        const upperCase = pageType.toUpperCase();
        if (!(upperCase in client_1.SeoPageType)) {
            throw new common_1.BadRequestException(`Invalid page type: ${pageType}. Valid types are: home, games, faq`);
        }
        return client_1.SeoPageType[upperCase];
    }
    async findByPageType(pageType) {
        const parsedPageType = this.parsePageType(pageType);
        const seoPage = await this.prisma.seoPage.findFirst({
            where: {
                pageType: parsedPageType,
                deletedAt: null,
            },
        });
        if (!seoPage) {
            return null;
        }
        return this.mapToResponseDto(seoPage);
    }
    async upsertByPageType(pageType, updateSeoPageDto) {
        const parsedPageType = this.parsePageType(pageType);
        const seoPage = await this.prisma.seoPage.upsert({
            where: {
                pageType: parsedPageType,
            },
            update: {
                keywords: updateSeoPageDto.keywords,
            },
            create: {
                pageType: parsedPageType,
                keywords: updateSeoPageDto.keywords,
            },
        });
        return this.mapToResponseDto(seoPage);
    }
    async findAll() {
        const seoPages = await this.prisma.seoPage.findMany({
            where: { deletedAt: null },
            orderBy: { createdAt: "asc" },
        });
        return seoPages.map((seoPage) => this.mapToResponseDto(seoPage));
    }
    mapToResponseDto(seoPage) {
        return {
            id: seoPage.id,
            pageType: seoPage.pageType,
            keywords: seoPage.keywords,
            createdAt: seoPage.createdAt,
            updatedAt: seoPage.updatedAt,
        };
    }
};
exports.SeoPagesService = SeoPagesService;
exports.SeoPagesService = SeoPagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SeoPagesService);
//# sourceMappingURL=seo-pages.service.js.map