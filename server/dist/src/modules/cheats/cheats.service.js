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
exports.CheatsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../shared/prisma/prisma.service");
const minio_service_1 = require("../../shared/minio/minio.service");
let CheatsService = class CheatsService {
    constructor(prisma, minioService) {
        this.prisma = prisma;
        this.minioService = minioService;
    }
    async create(createCheatDto) {
        const game = await this.prisma.game.findFirst({
            where: { id: createCheatDto.gameId, deletedAt: null },
        });
        if (!game) {
            throw new common_1.BadRequestException(`Game with ID ${createCheatDto.gameId} not found`);
        }
        const brand = await this.prisma.brand.findFirst({
            where: { id: createCheatDto.brandId, deletedAt: null },
        });
        if (!brand) {
            throw new common_1.BadRequestException(`Brand with ID ${createCheatDto.brandId} not found`);
        }
        const cheatName = createCheatDto.name || brand.name;
        const cheat = await this.prisma.cheat.create({
            data: {
                gameId: createCheatDto.gameId,
                brandId: createCheatDto.brandId,
                cheatDigitId: createCheatDto.cheatDigitId || null,
                reviewDigitalSeller: createCheatDto.reviewDigitalSeller
                    ? JSON.parse(JSON.stringify(createCheatDto.reviewDigitalSeller))
                    : null,
                name: cheatName,
                description: createCheatDto.description && createCheatDto.description.trim() !== ""
                    ? createCheatDto.description
                    : null,
                descriptionMarkdown: createCheatDto.descriptionMarkdown && createCheatDto.descriptionMarkdown.trim() !== ""
                    ? createCheatDto.descriptionMarkdown
                    : null,
                circularText: createCheatDto.circularText && createCheatDto.circularText.trim() !== ""
                    ? createCheatDto.circularText
                    : null,
                image: createCheatDto.image && createCheatDto.image.trim() !== "" ? createCheatDto.image : null,
                circularImage: createCheatDto.circularImage && createCheatDto.circularImage.trim() !== ""
                    ? createCheatDto.circularImage
                    : null,
                backgroundImage: createCheatDto.backgroundImage && createCheatDto.backgroundImage.trim() !== ""
                    ? createCheatDto.backgroundImage
                    : null,
                productName: createCheatDto.productName,
                windowsVersion: createCheatDto.windowsVersion && createCheatDto.windowsVersion.trim() !== ""
                    ? createCheatDto.windowsVersion
                    : null,
                gameVersion: createCheatDto.gameVersion && createCheatDto.gameVersion.trim() !== ""
                    ? createCheatDto.gameVersion
                    : null,
                gameMode: createCheatDto.gameMode && createCheatDto.gameMode.trim() !== ""
                    ? createCheatDto.gameMode
                    : null,
                processors: createCheatDto.processors && createCheatDto.processors.trim() !== ""
                    ? createCheatDto.processors
                    : null,
                supportedSystems: createCheatDto.supportedSystems && createCheatDto.supportedSystems.length > 0
                    ? createCheatDto.supportedSystems
                    : [],
                buttonText: createCheatDto.buttonText && createCheatDto.buttonText.trim() !== ""
                    ? createCheatDto.buttonText
                    : null,
                videoUrl: createCheatDto.videoUrl && createCheatDto.videoUrl.trim() !== ""
                    ? createCheatDto.videoUrl
                    : null,
                videoThumbnail: createCheatDto.videoThumbnail && createCheatDto.videoThumbnail.trim() !== ""
                    ? createCheatDto.videoThumbnail
                    : null,
                screenshots: createCheatDto.screenshots
                    ? JSON.parse(JSON.stringify(createCheatDto.screenshots))
                    : null,
                price: JSON.parse(JSON.stringify(createCheatDto.price)),
                breadcrumbs: JSON.parse(JSON.stringify(createCheatDto.breadcrumbs)),
                functions: createCheatDto.functions
                    ? JSON.parse(JSON.stringify(createCheatDto.functions))
                    : null,
                pricingPlans: createCheatDto.pricingPlans
                    ? JSON.parse(JSON.stringify(createCheatDto.pricingPlans))
                    : null,
                isNew: createCheatDto.isNew ?? false,
                isComingSoon: createCheatDto.isComingSoon ?? false,
                status: createCheatDto.status ?? "AVAILABLE",
            },
            include: {
                game: {
                    select: {
                        name: true,
                    },
                },
                brand: {
                    select: {
                        name: true,
                    },
                },
            },
        });
        return this.mapToResponseDto(cheat);
    }
    async findAll() {
        const cheats = await this.prisma.cheat.findMany({
            where: {},
            orderBy: [{ orderId: "asc" }, { createdAt: "desc" }],
            include: {
                game: {
                    select: {
                        name: true,
                    },
                },
                brand: {
                    select: {
                        name: true,
                    },
                },
            },
        });
        return cheats.map((cheat) => this.mapToResponseDto(cheat));
    }
    async findOne(id) {
        const cheat = await this.prisma.cheat.findFirst({
            where: { id, deletedAt: null },
            include: {
                game: {
                    select: {
                        name: true,
                    },
                },
                brand: {
                    select: {
                        name: true,
                    },
                },
            },
        });
        if (!cheat) {
            throw new common_1.NotFoundException(`Cheat with ID ${id} not found`);
        }
        return this.mapToResponseDto(cheat);
    }
    async update(id, updateCheatDto) {
        const existingCheat = await this.prisma.cheat.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingCheat) {
            throw new common_1.NotFoundException(`Cheat with ID ${id} not found`);
        }
        if (updateCheatDto.gameId) {
            const game = await this.prisma.game.findFirst({
                where: { id: updateCheatDto.gameId, deletedAt: null },
            });
            if (!game) {
                throw new common_1.BadRequestException(`Game with ID ${updateCheatDto.gameId} not found`);
            }
        }
        if (updateCheatDto.brandId) {
            const brand = await this.prisma.brand.findFirst({
                where: { id: updateCheatDto.brandId, deletedAt: null },
            });
            if (!brand) {
                throw new common_1.BadRequestException(`Brand with ID ${updateCheatDto.brandId} not found`);
            }
        }
        const updateData = {};
        if (updateCheatDto.gameId)
            updateData.gameId = updateCheatDto.gameId;
        if (updateCheatDto.brandId)
            updateData.brandId = updateCheatDto.brandId;
        if (updateCheatDto.reviewDigitalSeller !== undefined) {
            updateData.reviewDigitalSeller = updateCheatDto.reviewDigitalSeller
                ? JSON.parse(JSON.stringify(updateCheatDto.reviewDigitalSeller))
                : null;
        }
        if (updateCheatDto.name)
            updateData.name = updateCheatDto.name;
        if (updateCheatDto.description !== undefined) {
            updateData.description =
                updateCheatDto.description && updateCheatDto.description.trim() !== ""
                    ? updateCheatDto.description
                    : null;
        }
        if (updateCheatDto.descriptionMarkdown !== undefined) {
            updateData.descriptionMarkdown =
                updateCheatDto.descriptionMarkdown && updateCheatDto.descriptionMarkdown.trim() !== ""
                    ? updateCheatDto.descriptionMarkdown
                    : null;
        }
        if (updateCheatDto.seoText !== undefined) {
            updateData.seoText =
                updateCheatDto.seoText && updateCheatDto.seoText.trim() !== ""
                    ? updateCheatDto.seoText
                    : null;
        }
        if (updateCheatDto.circularText)
            updateData.circularText = updateCheatDto.circularText;
        if (updateCheatDto.image !== undefined) {
            updateData.image =
                updateCheatDto.image && updateCheatDto.image.trim() !== "" ? updateCheatDto.image : null;
        }
        if (updateCheatDto.circularImage !== undefined) {
            updateData.circularImage = updateCheatDto.circularImage ?? null;
        }
        if (updateCheatDto.backgroundImage !== undefined) {
            updateData.backgroundImage = updateCheatDto.backgroundImage ?? null;
        }
        if (updateCheatDto.productName)
            updateData.productName = updateCheatDto.productName;
        if (updateCheatDto.windowsVersion)
            updateData.windowsVersion = updateCheatDto.windowsVersion;
        if (updateCheatDto.gameVersion)
            updateData.gameVersion = updateCheatDto.gameVersion;
        if (updateCheatDto.gameMode)
            updateData.gameMode = updateCheatDto.gameMode;
        if (updateCheatDto.processors)
            updateData.processors = updateCheatDto.processors;
        if (updateCheatDto.supportedSystems !== undefined) {
            updateData.supportedSystems =
                updateCheatDto.supportedSystems && updateCheatDto.supportedSystems.length > 0
                    ? updateCheatDto.supportedSystems
                    : [];
        }
        if (updateCheatDto.buttonText)
            updateData.buttonText = updateCheatDto.buttonText;
        if (updateCheatDto.videoUrl !== undefined)
            updateData.videoUrl = updateCheatDto.videoUrl;
        if (updateCheatDto.videoThumbnail !== undefined)
            updateData.videoThumbnail = updateCheatDto.videoThumbnail;
        if (updateCheatDto.screenshots !== undefined) {
            updateData.screenshots = updateCheatDto.screenshots;
        }
        if (updateCheatDto.price !== undefined)
            updateData.price = JSON.parse(JSON.stringify(updateCheatDto.price));
        if (updateCheatDto.breadcrumbs !== undefined)
            updateData.breadcrumbs = JSON.parse(JSON.stringify(updateCheatDto.breadcrumbs));
        if (updateCheatDto.functions !== undefined) {
            updateData.functions = updateCheatDto.functions
                ? JSON.parse(JSON.stringify(updateCheatDto.functions))
                : null;
        }
        if (updateCheatDto.pricingPlans !== undefined) {
            updateData.pricingPlans = updateCheatDto.pricingPlans
                ? JSON.parse(JSON.stringify(updateCheatDto.pricingPlans))
                : null;
        }
        if (updateCheatDto.isNew !== undefined)
            updateData.isNew = updateCheatDto.isNew;
        if (updateCheatDto.isComingSoon !== undefined)
            updateData.isComingSoon = updateCheatDto.isComingSoon;
        if (updateCheatDto.status !== undefined)
            updateData.status = updateCheatDto.status;
        const cheat = await this.prisma.cheat.update({
            where: { id },
            data: updateData,
            include: {
                game: {
                    select: {
                        name: true,
                    },
                },
                brand: {
                    select: {
                        name: true,
                    },
                },
            },
        });
        return this.mapToResponseDto(cheat);
    }
    async remove(id) {
        const existingCheat = await this.prisma.cheat.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingCheat) {
            throw new common_1.NotFoundException(`Cheat with ID ${id} not found`);
        }
        await this.prisma.cheat.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
    async duplicate(id) {
        const existingCheat = await this.prisma.cheat.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingCheat) {
            throw new common_1.NotFoundException(`Cheat with ID ${id} not found`);
        }
        const duplicatedCheat = await this.prisma.cheat.create({
            data: {
                gameId: existingCheat.gameId,
                brandId: existingCheat.brandId,
                name: `${existingCheat.name} (Copy)`,
                description: existingCheat.description,
                descriptionMarkdown: existingCheat.descriptionMarkdown,
                seoText: existingCheat.seoText,
                circularText: existingCheat.circularText,
                image: existingCheat.image,
                circularImage: existingCheat.circularImage,
                backgroundImage: existingCheat.backgroundImage,
                productName: existingCheat.productName,
                windowsVersion: existingCheat.windowsVersion,
                gameVersion: existingCheat.gameVersion,
                gameMode: existingCheat.gameMode,
                processors: existingCheat.processors,
                supportedSystems: existingCheat.supportedSystems,
                buttonText: existingCheat.buttonText,
                videoUrl: existingCheat.videoUrl,
                videoThumbnail: existingCheat.videoThumbnail,
                screenshots: existingCheat.screenshots,
                price: existingCheat.price,
                breadcrumbs: existingCheat.breadcrumbs,
                functions: existingCheat.functions,
                pricingPlans: existingCheat.pricingPlans,
                isNew: existingCheat.isNew,
                isComingSoon: existingCheat.isComingSoon,
                status: "DRAFT",
            },
            include: {
                game: {
                    select: {
                        name: true,
                    },
                },
                brand: {
                    select: {
                        name: true,
                    },
                },
            },
        });
        return this.mapToResponseDto(duplicatedCheat);
    }
    async bulkUpdateStatus(bulkUpdateDto) {
        const existingCheats = await this.prisma.cheat.findMany({
            where: {
                id: { in: bulkUpdateDto.ids },
                deletedAt: null,
            },
            select: { id: true },
        });
        const existingCheatIds = existingCheats.map((cheat) => cheat.id);
        const missingIds = bulkUpdateDto.ids.filter((id) => !existingCheatIds.includes(id));
        if (missingIds.length > 0) {
            throw new common_1.NotFoundException(`Cheats with IDs ${missingIds.join(", ")} not found`);
        }
        const updatedCheats = await this.prisma.$transaction(async (tx) => {
            await tx.cheat.updateMany({
                where: {
                    id: { in: bulkUpdateDto.ids },
                    deletedAt: null,
                },
                data: {
                    status: bulkUpdateDto.status,
                    updatedAt: new Date(),
                },
            });
            const cheats = await tx.cheat.findMany({
                where: {
                    id: { in: bulkUpdateDto.ids },
                    deletedAt: null,
                },
                include: {
                    game: {
                        select: {
                            name: true,
                        },
                    },
                    brand: {
                        select: {
                            name: true,
                        },
                    },
                },
            });
            return cheats;
        });
        return updatedCheats.map((cheat) => this.mapToResponseDto(cheat));
    }
    async reorderCheats(cheatIds) {
        const existingCheats = await this.prisma.cheat.findMany({
            where: {
                id: { in: cheatIds },
                deletedAt: null,
            },
            select: { id: true },
        });
        const existingCheatIds = existingCheats.map((cheat) => cheat.id);
        const missingIds = cheatIds.filter((id) => !existingCheatIds.includes(id));
        if (missingIds.length > 0) {
            throw new common_1.NotFoundException(`Cheats with IDs ${missingIds.join(", ")} not found`);
        }
        const updatedCheats = await this.prisma.$transaction(async (tx) => {
            const updatePromises = cheatIds.map((cheatId, index) => tx.cheat.update({
                where: { id: cheatId },
                data: {
                    orderId: index,
                    updatedAt: new Date(),
                },
            }));
            await Promise.all(updatePromises);
            const cheats = await tx.cheat.findMany({
                where: {
                    id: { in: cheatIds },
                    deletedAt: null,
                },
                orderBy: { orderId: "asc" },
                include: {
                    game: {
                        select: {
                            name: true,
                        },
                    },
                    brand: {
                        select: {
                            name: true,
                        },
                    },
                },
            });
            return cheats;
        });
        return updatedCheats.map((cheat) => this.mapToResponseDto(cheat));
    }
    mapToResponseDto(cheat) {
        return {
            id: cheat.id,
            gameId: cheat.gameId,
            gameName: cheat.game?.name ?? "",
            name: cheat.name,
            brandName: cheat.brand?.name ?? "",
            cheatDigitId: cheat.cheatDigitId ?? undefined,
            reviewDigitalSeller: cheat.reviewDigitalSeller || undefined,
            description: cheat.description,
            descriptionMarkdown: cheat.descriptionMarkdown ?? undefined,
            seoText: cheat.seoText ?? undefined,
            circularText: cheat.circularText,
            image: this.minioService.transformToPublicUrl(cheat.image),
            circularImage: this.minioService.transformToPublicUrl(cheat.circularImage),
            backgroundImage: this.minioService.transformToPublicUrl(cheat.backgroundImage),
            price: cheat.price,
            productName: cheat.productName,
            windowsVersion: cheat.windowsVersion,
            gameVersion: cheat.gameVersion,
            gameMode: cheat.gameMode,
            processors: cheat.processors,
            supportedSystems: cheat.supportedSystems ?? [],
            buttonText: cheat.buttonText,
            breadcrumbs: cheat.breadcrumbs,
            videoUrl: cheat.videoUrl ?? undefined,
            videoThumbnail: cheat.videoThumbnail ?? undefined,
            screenshots: cheat.screenshots ? cheat.screenshots : undefined,
            functions: cheat.functions ? cheat.functions : undefined,
            pricingPlans: cheat.pricingPlans ? cheat.pricingPlans : undefined,
            isNew: cheat.isNew ?? undefined,
            isComingSoon: cheat.isComingSoon ?? undefined,
            status: cheat.status,
            createdAt: cheat.createdAt,
            updatedAt: cheat.updatedAt,
        };
    }
};
exports.CheatsService = CheatsService;
exports.CheatsService = CheatsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        minio_service_1.MinioService])
], CheatsService);
//# sourceMappingURL=cheats.service.js.map