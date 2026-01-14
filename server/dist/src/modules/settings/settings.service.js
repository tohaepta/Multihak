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
exports.SettingsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../../shared/prisma/prisma.service");
const minio_service_1 = require("../../shared/minio/minio.service");
let SettingsService = class SettingsService {
    constructor(prisma, minioService) {
        this.prisma = prisma;
        this.minioService = minioService;
    }
    async getSettings() {
        let settings = await this.prisma.settings.findFirst({
            orderBy: { updatedAt: "desc" },
        });
        if (!settings) {
            settings = await this.prisma.settings.create({
                data: {
                    footerLinks: [
                        { label: "Задать вопрос", href: "#" },
                        { label: "Discord", href: "#" },
                        { label: "Telegram", href: "#" },
                    ],
                    supportLinks: [
                        { label: "Техническая поддержка", href: "#" },
                        { label: "Связь с администратором", href: "#" },
                    ],
                    gameIdsForCarousel: [],
                    mainPageTitle: null,
                    mainPageDescription: null,
                    siteName: null,
                },
            });
        }
        return this.mapToResponseDto(settings);
    }
    async updateSettings(updateSettingsDto) {
        let settings = await this.prisma.settings.findFirst({
            orderBy: { updatedAt: "desc" },
        });
        const updateData = {};
        if (updateSettingsDto.sellerId !== undefined) {
            updateData.sellerId = updateSettingsDto.sellerId;
        }
        if (updateSettingsDto.howToBuyVideoUrl !== undefined) {
            updateData.howToBuyVideoUrl = updateSettingsDto.howToBuyVideoUrl;
        }
        if (updateSettingsDto.howToBuyVideoThumbnail !== undefined) {
            updateData.howToBuyVideoThumbnail = updateSettingsDto.howToBuyVideoThumbnail;
        }
        if (updateSettingsDto.gameIdsForIcons !== undefined) {
            updateData.gameIdsForIcons = updateSettingsDto.gameIdsForIcons;
        }
        if (updateSettingsDto.gameIdsForCarousel !== undefined) {
            updateData.gameIdsForCarousel = updateSettingsDto.gameIdsForCarousel;
        }
        if (updateSettingsDto.iconUrl !== undefined) {
            updateData.iconUrl = updateSettingsDto.iconUrl;
        }
        if (updateSettingsDto.mainPageTitle !== undefined) {
            updateData.mainPageTitle = updateSettingsDto.mainPageTitle;
        }
        if (updateSettingsDto.mainPageDescription !== undefined) {
            updateData.mainPageDescription = updateSettingsDto.mainPageDescription;
        }
        if (updateSettingsDto.siteName !== undefined) {
            updateData.siteName = updateSettingsDto.siteName;
        }
        if (updateSettingsDto.footerLinks !== undefined && updateSettingsDto.footerLinks !== null) {
            updateData.footerLinks = updateSettingsDto.footerLinks;
        }
        if (updateSettingsDto.supportLink !== undefined) {
            updateData.supportLink = updateSettingsDto.supportLink;
        }
        if (updateSettingsDto.supportLinks !== undefined && updateSettingsDto.supportLinks !== null) {
            updateData.supportLinks = updateSettingsDto.supportLinks;
        }
        if (updateSettingsDto.footerLabels !== undefined && updateSettingsDto.footerLabels !== null) {
            updateData.footerLabels = updateSettingsDto.footerLabels;
        }
        if (!settings) {
            settings = await this.prisma.settings.create({
                data: {
                    sellerId: updateSettingsDto.sellerId,
                    howToBuyVideoUrl: updateSettingsDto.howToBuyVideoUrl,
                    howToBuyVideoThumbnail: updateSettingsDto.howToBuyVideoThumbnail,
                    gameIdsForIcons: updateSettingsDto.gameIdsForIcons || [],
                    gameIdsForCarousel: updateSettingsDto.gameIdsForCarousel,
                    footerLinks: updateSettingsDto.footerLinks
                        ? updateSettingsDto.footerLinks
                        : client_1.Prisma.JsonNull,
                    supportLinks: updateSettingsDto.supportLinks
                        ? updateSettingsDto.supportLinks
                        : client_1.Prisma.JsonNull,
                    footerLabels: updateSettingsDto.footerLabels
                        ? updateSettingsDto.footerLabels
                        : client_1.Prisma.JsonNull,
                    supportLink: updateSettingsDto.supportLink,
                    iconUrl: updateSettingsDto.iconUrl,
                    mainPageTitle: updateSettingsDto.mainPageTitle,
                    mainPageDescription: updateSettingsDto.mainPageDescription,
                    siteName: updateSettingsDto.siteName,
                },
            });
        }
        else {
            settings = await this.prisma.settings.update({
                where: { id: settings.id },
                data: updateData,
            });
        }
        return this.mapToResponseDto(settings);
    }
    mapToResponseDto(settings) {
        return {
            id: settings.id,
            sellerId: settings.sellerId,
            howToBuyVideoUrl: settings.howToBuyVideoUrl
                ? this.minioService.transformToPublicUrl(settings.howToBuyVideoUrl)
                : undefined,
            howToBuyVideoThumbnail: settings.howToBuyVideoThumbnail
                ? this.minioService.transformToPublicUrl(settings.howToBuyVideoThumbnail)
                : undefined,
            gameIdsForIcons: settings.gameIdsForIcons || [],
            gameIdsForCarousel: settings.gameIdsForCarousel || [],
            footerLinks: settings.footerLinks || [],
            footerLabels: settings.footerLabels || [],
            supportLinks: settings.supportLinks || [],
            supportLink: settings.supportLink,
            iconUrl: settings.iconUrl
                ? this.minioService.transformToPublicUrl(settings.iconUrl)
                : undefined,
            mainPageTitle: settings.mainPageTitle,
            mainPageDescription: settings.mainPageDescription,
            siteName: settings.siteName,
            createdAt: settings.createdAt,
            updatedAt: settings.updatedAt,
        };
    }
};
exports.SettingsService = SettingsService;
exports.SettingsService = SettingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        minio_service_1.MinioService])
], SettingsService);
//# sourceMappingURL=settings.service.js.map