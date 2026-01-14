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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GamesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const games_service_1 = require("./games.service");
const create_game_dto_1 = require("./dto/create-game.dto");
const update_game_dto_1 = require("./dto/update-game.dto");
const game_response_dto_1 = require("./dto/game-response.dto");
const game_with_cheats_response_dto_1 = require("./dto/game-with-cheats-response.dto");
const cheat_response_dto_1 = require("../cheats/dto/cheat-response.dto");
let GamesController = class GamesController {
    constructor(gamesService) {
        this.gamesService = gamesService;
    }
    async create(createGameDto) {
        return this.gamesService.create(createGameDto);
    }
    async findAll() {
        return this.gamesService.findAll();
    }
    async findAllWithCheats() {
        return this.gamesService.findAllWithCheats();
    }
    async search(query) {
        return this.gamesService.search(query);
    }
    async findOne(id) {
        return this.gamesService.findOne(id);
    }
    async findOneWithCheats(id) {
        return this.gamesService.findOneWithCheats(id);
    }
    async findCheatsByGameId(id) {
        return this.gamesService.findCheatsByGameId(id);
    }
    async update(id, updateGameDto) {
        return this.gamesService.update(id, updateGameDto);
    }
};
exports.GamesController = GamesController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: "Create a new game" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Game created successfully",
        type: game_response_dto_1.GameResponseDto,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_game_dto_1.CreateGameDto]),
    __metadata("design:returntype", Promise)
], GamesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all games" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all games",
        type: [game_response_dto_1.GameResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GamesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("with-cheats"),
    (0, swagger_1.ApiOperation)({ summary: "Get all games with their cheats" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all games with cheats",
        type: [game_with_cheats_response_dto_1.GameWithCheatsResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GamesController.prototype, "findAllWithCheats", null);
__decorate([
    (0, common_1.Get)("search"),
    (0, swagger_1.ApiOperation)({ summary: "Search games and cheats by query" }),
    (0, swagger_1.ApiQuery)({ name: "q", description: "Search query", required: true }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of games with matching cheats",
        type: [game_with_cheats_response_dto_1.GameWithCheatsResponseDto],
    }),
    __param(0, (0, common_1.Query)("q")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], GamesController.prototype, "search", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get a game by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Game ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Game found",
        type: game_response_dto_1.GameResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Game not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], GamesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(":id/with-cheats"),
    (0, swagger_1.ApiOperation)({ summary: "Get a game by ID with all its cheats" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Game ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Game with cheats found",
        type: game_with_cheats_response_dto_1.GameWithCheatsResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Game not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], GamesController.prototype, "findOneWithCheats", null);
__decorate([
    (0, common_1.Get)(":id/cheats"),
    (0, swagger_1.ApiOperation)({ summary: "Get all cheats for a game by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Game ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of cheats for the game",
        type: [cheat_response_dto_1.CheatResponseDto],
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Game not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], GamesController.prototype, "findCheatsByGameId", null);
__decorate([
    (0, common_1.Put)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update a game" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Game ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Game updated successfully",
        type: game_response_dto_1.GameResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Game not found" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_game_dto_1.UpdateGameDto]),
    __metadata("design:returntype", Promise)
], GamesController.prototype, "update", null);
exports.GamesController = GamesController = __decorate([
    (0, swagger_1.ApiTags)("games"),
    (0, common_1.Controller)("games"),
    __metadata("design:paramtypes", [games_service_1.GamesService])
], GamesController);
//# sourceMappingURL=games.controller.js.map