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
exports.HomeLinksController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const home_links_service_1 = require("./home-links.service");
const create_home_link_dto_1 = require("./dto/create-home-link.dto");
const update_home_link_dto_1 = require("./dto/update-home-link.dto");
const home_link_response_dto_1 = require("./dto/home-link-response.dto");
let HomeLinksController = class HomeLinksController {
    constructor(homeLinksService) {
        this.homeLinksService = homeLinksService;
    }
    async create(createHomeLinkDto) {
        return this.homeLinksService.create(createHomeLinkDto);
    }
    async findAll() {
        return this.homeLinksService.findAll();
    }
    async findActive() {
        return this.homeLinksService.findActive();
    }
    async findOne(id) {
        return this.homeLinksService.findOne(id);
    }
    async update(id, updateHomeLinkDto) {
        return this.homeLinksService.update(id, updateHomeLinkDto);
    }
    async remove(id) {
        return this.homeLinksService.remove(id);
    }
};
exports.HomeLinksController = HomeLinksController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: "Create a new home link" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Home link created successfully",
        type: home_link_response_dto_1.HomeLinkResponseDto,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_home_link_dto_1.CreateHomeLinkDto]),
    __metadata("design:returntype", Promise)
], HomeLinksController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all home links (admin)" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all home links",
        type: [home_link_response_dto_1.HomeLinkResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HomeLinksController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("active"),
    (0, swagger_1.ApiOperation)({ summary: "Get active home links (public)" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of active home links",
        type: [home_link_response_dto_1.HomeLinkResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HomeLinksController.prototype, "findActive", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get a home link by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Home link ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Home link found",
        type: home_link_response_dto_1.HomeLinkResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Home link not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HomeLinksController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(":id"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: "Update a home link" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Home link ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Home link updated successfully",
        type: home_link_response_dto_1.HomeLinkResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Home link not found" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_home_link_dto_1.UpdateHomeLinkDto]),
    __metadata("design:returntype", Promise)
], HomeLinksController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: "Delete a home link" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Home link ID" }),
    (0, swagger_1.ApiResponse)({ status: 204, description: "Home link deleted successfully" }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Home link not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HomeLinksController.prototype, "remove", null);
exports.HomeLinksController = HomeLinksController = __decorate([
    (0, swagger_1.ApiTags)("home-links"),
    (0, common_1.Controller)("home-links"),
    __metadata("design:paramtypes", [home_links_service_1.HomeLinksService])
], HomeLinksController);
//# sourceMappingURL=home-links.controller.js.map