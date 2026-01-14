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
exports.SeoPagesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const seo_pages_service_1 = require("./seo-pages.service");
const update_seo_page_dto_1 = require("./dto/update-seo-page.dto");
const seo_page_response_dto_1 = require("./dto/seo-page-response.dto");
let SeoPagesController = class SeoPagesController {
    constructor(seoPagesService) {
        this.seoPagesService = seoPagesService;
    }
    async findByPageType(pageType) {
        return this.seoPagesService.findByPageType(pageType);
    }
    async updateByPageType(pageType, updateSeoPageDto) {
        return this.seoPagesService.upsertByPageType(pageType, updateSeoPageDto);
    }
    async findAll() {
        return this.seoPagesService.findAll();
    }
};
exports.SeoPagesController = SeoPagesController;
__decorate([
    (0, common_1.Get)(":pageType"),
    (0, swagger_1.ApiOperation)({ summary: "Get SEO keywords for a specific page type" }),
    (0, swagger_1.ApiParam)({
        name: "pageType",
        description: "Page type (home, games, faq)",
        enum: ["home", "games", "faq"],
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "SEO page found",
        type: seo_page_response_dto_1.SeoPageResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "SEO page not found" }),
    __param(0, (0, common_1.Param)("pageType")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SeoPagesController.prototype, "findByPageType", null);
__decorate([
    (0, common_1.Put)(":pageType"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: "Update SEO keywords for a specific page type" }),
    (0, swagger_1.ApiParam)({
        name: "pageType",
        description: "Page type (home, games, faq)",
        enum: ["home", "games", "faq"],
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "SEO page updated successfully",
        type: seo_page_response_dto_1.SeoPageResponseDto,
    }),
    __param(0, (0, common_1.Param)("pageType")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_seo_page_dto_1.UpdateSeoPageDto]),
    __metadata("design:returntype", Promise)
], SeoPagesController.prototype, "updateByPageType", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all SEO pages" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all SEO pages",
        type: [seo_page_response_dto_1.SeoPageResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SeoPagesController.prototype, "findAll", null);
exports.SeoPagesController = SeoPagesController = __decorate([
    (0, swagger_1.ApiTags)("seo-pages"),
    (0, common_1.Controller)("seo-pages"),
    __metadata("design:paramtypes", [seo_pages_service_1.SeoPagesService])
], SeoPagesController);
//# sourceMappingURL=seo-pages.controller.js.map