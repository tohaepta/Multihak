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
exports.GamesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../shared/prisma/prisma.service");
const minio_service_1 = require("../../shared/minio/minio.service");
let GamesService = class GamesService {
    constructor(prisma, minioService) {
        this.prisma = prisma;
        this.minioService = minioService;
    }
    async create(createGameDto) {
        const game = await this.prisma.game.create({
            data: {
                name: createGameDto.name,
                color: createGameDto.color,
                categoryId: createGameDto.categoryId,
                image: createGameDto.image,
                backgroundImage: createGameDto.backgroundImage,
                icon: createGameDto.icon,
                seoText: createGameDto.seoText,
            },
            include: {
                category: true,
            },
        });
        return this.mapToResponseDto(game);
    }
    async findAll() {
        const games = await this.prisma.game.findMany({
            where: { deletedAt: null },
            include: {
                category: true,
            },
            orderBy: { createdAt: "desc" },
        });
        return games.map((game) => this.mapToResponseDto(game));
    }
    async findOne(id) {
        const game = await this.prisma.game.findFirst({
            where: { id, deletedAt: null },
            include: {
                category: true,
            },
        });
        if (!game) {
            throw new common_1.NotFoundException(`Game with ID ${id} not found`);
        }
        return this.mapToResponseDto(game);
    }
    async findOneWithCheats(id) {
        const game = await this.prisma.game.findFirst({
            where: { id, deletedAt: null },
            include: {
                category: true,
                cheats: {
                    where: {
                        deletedAt: null,
                        status: {
                            not: "DRAFT",
                        },
                    },
                    include: {
                        brand: true,
                    },
                    orderBy: { orderId: "asc" },
                },
            },
        });
        if (!game) {
            throw new common_1.NotFoundException(`Game with ID ${id} not found`);
        }
        const gameDto = this.mapToResponseDto(game);
        const cheats = game.cheats.map((cheat) => this.mapCheatToResponseDto(cheat, game.name));
        return {
            ...gameDto,
            cheats,
        };
    }
    async findCheatsByGameId(id) {
        const game = await this.prisma.game.findFirst({
            where: { id, deletedAt: null },
            select: { id: true, name: true },
        });
        if (!game) {
            throw new common_1.NotFoundException(`Game with ID ${id} not found`);
        }
        const cheats = await this.prisma.cheat.findMany({
            where: {
                gameId: id,
                deletedAt: null,
                status: {
                    not: "DRAFT",
                },
            },
            include: {
                brand: true,
            },
            orderBy: { orderId: "asc" },
        });
        return cheats.map((cheat) => this.mapCheatToResponseDto(cheat, game.name));
    }
    async findAllWithCheats() {
        const games = await this.prisma.game.findMany({
            where: {
                deletedAt: null,
            },
            include: {
                category: true,
                cheats: {
                    where: {
                        deletedAt: null,
                        status: {
                            not: "DRAFT",
                        },
                    },
                    include: {
                        brand: true,
                    },
                    orderBy: { orderId: "asc" },
                },
            },
            orderBy: { createdAt: "desc" },
        });
        return games.map((game) => {
            const gameDto = this.mapToResponseDto(game);
            const cheats = game.cheats.map((cheat) => this.mapCheatToResponseDto(cheat, game.name));
            return {
                ...gameDto,
                cheats,
            };
        });
    }
    async search(query) {
        if (!query || query.trim().length === 0) {
            return [];
        }
        const searchQuery = query.trim().toLowerCase();
        const games = await this.prisma.game.findMany({
            where: {
                deletedAt: null,
                OR: [
                    {
                        name: {
                            contains: searchQuery,
                            mode: "insensitive",
                        },
                    },
                    {
                        category: {
                            name: {
                                contains: searchQuery,
                                mode: "insensitive",
                            },
                        },
                    },
                    {
                        cheats: {
                            some: {
                                deletedAt: null,
                                status: {
                                    not: "DRAFT",
                                },
                                OR: [
                                    {
                                        name: {
                                            contains: searchQuery,
                                            mode: "insensitive",
                                        },
                                    },
                                    {
                                        brand: {
                                            name: {
                                                contains: searchQuery,
                                                mode: "insensitive",
                                            },
                                        },
                                    },
                                ],
                            },
                        },
                    },
                ],
            },
            include: {
                category: true,
                cheats: {
                    where: {
                        deletedAt: null,
                        status: {
                            not: "DRAFT",
                        },
                    },
                    include: {
                        brand: true,
                    },
                    orderBy: { orderId: "asc" },
                },
            },
            orderBy: { createdAt: "desc" },
        });
        return games
            .map((game) => {
            const gameDto = this.mapToResponseDto(game);
            const allCheats = game.cheats.map((cheat) => this.mapCheatToResponseDto(cheat, game.name));
            const gameNameMatches = game.name.toLowerCase().includes(searchQuery);
            const categoryMatches = game.category?.name.toLowerCase().includes(searchQuery);
            const filteredCheats = gameNameMatches || categoryMatches
                ? allCheats
                : allCheats.filter((cheat) => cheat.name.toLowerCase().includes(searchQuery) ||
                    cheat.brandName?.toLowerCase().includes(searchQuery));
            return {
                ...gameDto,
                cheats: filteredCheats,
            };
        })
            .filter((game) => {
            const gameNameMatches = game.name.toLowerCase().includes(searchQuery);
            const categoryMatches = game.categoryName?.toLowerCase().includes(searchQuery);
            return game.cheats.length > 0 || gameNameMatches || categoryMatches;
        })
            .sort((a, b) => {
            const aGameMatch = a.name.toLowerCase() === searchQuery;
            const bGameMatch = b.name.toLowerCase() === searchQuery;
            if (aGameMatch && !bGameMatch)
                return -1;
            if (!aGameMatch && bGameMatch)
                return 1;
            const aStartsWith = a.name.toLowerCase().startsWith(searchQuery);
            const bStartsWith = b.name.toLowerCase().startsWith(searchQuery);
            if (aStartsWith && !bStartsWith)
                return -1;
            if (!aStartsWith && bStartsWith)
                return 1;
            return a.name.localeCompare(b.name);
        });
    }
    mapCheatToResponseDto(cheat, gameName) {
        return {
            id: cheat.id,
            gameId: cheat.gameId,
            gameName: gameName ?? "",
            name: cheat.name,
            brandName: cheat.brand?.name ?? "",
            description: cheat.description,
            descriptionMarkdown: cheat.descriptionMarkdown ?? undefined,
            circularText: cheat.circularText,
            image: cheat.image,
            circularImage: cheat.circularImage ?? undefined,
            backgroundImage: cheat.backgroundImage ?? undefined,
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
    async update(id, updateGameDto) {
        const existingGame = await this.prisma.game.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingGame) {
            throw new common_1.NotFoundException(`Game with ID ${id} not found`);
        }
        const game = await this.prisma.game.update({
            where: { id },
            data: {
                ...(updateGameDto.name && { name: updateGameDto.name }),
                ...(updateGameDto.color && { color: updateGameDto.color }),
                ...(updateGameDto.categoryId !== undefined && { categoryId: updateGameDto.categoryId }),
                ...(updateGameDto.image !== undefined && { image: updateGameDto.image }),
                ...(updateGameDto.backgroundImage !== undefined && {
                    backgroundImage: updateGameDto.backgroundImage,
                }),
                ...(updateGameDto.icon !== undefined && { icon: updateGameDto.icon }),
                ...(updateGameDto.seoText !== undefined && { seoText: updateGameDto.seoText }),
            },
            include: {
                category: true,
            },
        });
        return this.mapToResponseDto(game);
    }
    mapToResponseDto(game) {
        return {
            id: game.id,
            name: game.name,
            color: game.color,
            categoryId: game.categoryId,
            categoryName: game.category?.name,
            image: this.minioService.transformToPublicUrl(game.image),
            backgroundImage: this.minioService.transformToPublicUrl(game.backgroundImage),
            icon: this.minioService.transformToPublicUrl(game.icon),
            seoText: game.seoText,
            createdAt: game.createdAt,
            updatedAt: game.updatedAt,
        };
    }
};
exports.GamesService = GamesService;
exports.GamesService = GamesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        minio_service_1.MinioService])
], GamesService);
//# sourceMappingURL=games.service.js.map