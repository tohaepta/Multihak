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
exports.CheatsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const cheats_service_1 = require("./cheats.service");
const create_cheat_dto_1 = require("./dto/create-cheat.dto");
const update_cheat_dto_1 = require("./dto/update-cheat.dto");
const bulk_update_cheat_status_dto_1 = require("./dto/bulk-update-cheat-status.dto");
const reorder_cheats_dto_1 = require("./dto/reorder-cheats.dto");
const cheat_response_dto_1 = require("./dto/cheat-response.dto");
let CheatsController = class CheatsController {
    constructor(cheatsService) {
        this.cheatsService = cheatsService;
    }
    async create(createCheatDto) {
        return this.cheatsService.create(createCheatDto);
    }
    async findAll() {
        return this.cheatsService.findAll();
    }
    async bulkUpdateStatus(bulkUpdateDto) {
        return this.cheatsService.bulkUpdateStatus(bulkUpdateDto);
    }
    async reorderCheats(reorderDto) {
        return this.cheatsService.reorderCheats(reorderDto.cheatIds);
    }
    async findOne(id) {
        return this.cheatsService.findOne(id);
    }
    async update(id, updateCheatDto) {
        return this.cheatsService.update(id, updateCheatDto);
    }
    async remove(id) {
        return this.cheatsService.remove(id);
    }
    async duplicate(id) {
        return this.cheatsService.duplicate(id);
    }
};
exports.CheatsController = CheatsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: "Create a new cheat" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Cheat created successfully",
        type: cheat_response_dto_1.CheatResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid game ID" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_cheat_dto_1.CreateCheatDto]),
    __metadata("design:returntype", Promise)
], CheatsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all cheats" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all cheats",
        type: [cheat_response_dto_1.CheatResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CheatsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Put)("bulk-status"),
    (0, swagger_1.ApiOperation)({ summary: "Bulk update cheat statuses" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Cheat statuses updated successfully",
        type: [cheat_response_dto_1.CheatResponseDto],
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "One or more cheats not found" }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid request data" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bulk_update_cheat_status_dto_1.BulkUpdateCheatStatusDto]),
    __metadata("design:returntype", Promise)
], CheatsController.prototype, "bulkUpdateStatus", null);
__decorate([
    (0, common_1.Put)("reorder"),
    (0, swagger_1.ApiOperation)({ summary: "Reorder cheats by orderId" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Cheats reordered successfully",
        type: [cheat_response_dto_1.CheatResponseDto],
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "One or more cheats not found" }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid request data" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [reorder_cheats_dto_1.ReorderCheatsDto]),
    __metadata("design:returntype", Promise)
], CheatsController.prototype, "reorderCheats", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get a cheat by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Cheat ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Cheat found",
        type: cheat_response_dto_1.CheatResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Cheat not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CheatsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update a cheat" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Cheat ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Cheat updated successfully",
        type: cheat_response_dto_1.CheatResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Cheat not found" }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid game ID" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_cheat_dto_1.UpdateCheatDto]),
    __metadata("design:returntype", Promise)
], CheatsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: "Delete a cheat" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Cheat ID" }),
    (0, swagger_1.ApiResponse)({ status: 204, description: "Cheat deleted successfully" }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Cheat not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CheatsController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)("duplicate/:id"),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: "Duplicate a cheat" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Cheat ID to duplicate" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Cheat duplicated successfully",
        type: cheat_response_dto_1.CheatResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Cheat not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CheatsController.prototype, "duplicate", null);
exports.CheatsController = CheatsController = __decorate([
    (0, swagger_1.ApiTags)("cheats"),
    (0, common_1.Controller)("cheats"),
    __metadata("design:paramtypes", [cheats_service_1.CheatsService])
], CheatsController);
//# sourceMappingURL=cheats.controller.js.map