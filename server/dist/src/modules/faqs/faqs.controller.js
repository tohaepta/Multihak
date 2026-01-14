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
exports.FaqsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const faqs_service_1 = require("./faqs.service");
const create_faq_dto_1 = require("./dto/create-faq.dto");
const update_faq_dto_1 = require("./dto/update-faq.dto");
const faq_response_dto_1 = require("./dto/faq-response.dto");
let FaqsController = class FaqsController {
    constructor(faqsService) {
        this.faqsService = faqsService;
    }
    async create(createFaqDto) {
        return this.faqsService.create(createFaqDto);
    }
    async findAll() {
        return this.faqsService.findAll();
    }
    async findActive() {
        return this.faqsService.findActive();
    }
    async findOne(id) {
        return this.faqsService.findOne(id);
    }
    async update(id, updateFaqDto) {
        return this.faqsService.update(id, updateFaqDto);
    }
    async remove(id) {
        return this.faqsService.remove(id);
    }
};
exports.FaqsController = FaqsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: "Create a new FAQ" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "FAQ created successfully",
        type: faq_response_dto_1.FaqResponseDto,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_faq_dto_1.CreateFaqDto]),
    __metadata("design:returntype", Promise)
], FaqsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all FAQs (admin)" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all FAQs",
        type: [faq_response_dto_1.FaqResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], FaqsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("active"),
    (0, swagger_1.ApiOperation)({ summary: "Get active FAQs (public)" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of active FAQs",
        type: [faq_response_dto_1.FaqResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], FaqsController.prototype, "findActive", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get a FAQ by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "FAQ ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "FAQ found",
        type: faq_response_dto_1.FaqResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "FAQ not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FaqsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(":id"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: "Update a FAQ" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "FAQ ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "FAQ updated successfully",
        type: faq_response_dto_1.FaqResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "FAQ not found" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_faq_dto_1.UpdateFaqDto]),
    __metadata("design:returntype", Promise)
], FaqsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: "Delete a FAQ" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "FAQ ID" }),
    (0, swagger_1.ApiResponse)({ status: 204, description: "FAQ deleted successfully" }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "FAQ not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FaqsController.prototype, "remove", null);
exports.FaqsController = FaqsController = __decorate([
    (0, swagger_1.ApiTags)("faqs"),
    (0, common_1.Controller)("faqs"),
    __metadata("design:paramtypes", [faqs_service_1.FaqsService])
], FaqsController);
//# sourceMappingURL=faqs.controller.js.map