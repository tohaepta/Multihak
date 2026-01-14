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
exports.BrandsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const brands_service_1 = require("./brands.service");
const create_brand_dto_1 = require("./dto/create-brand.dto");
const update_brand_dto_1 = require("./dto/update-brand.dto");
const brand_response_dto_1 = require("./dto/brand-response.dto");
let BrandsController = class BrandsController {
    constructor(brandsService) {
        this.brandsService = brandsService;
    }
    async create(createBrandDto) {
        return this.brandsService.create(createBrandDto);
    }
    async findAll() {
        return this.brandsService.findAll();
    }
    async findOne(id) {
        return this.brandsService.findOne(id);
    }
    async update(id, updateBrandDto) {
        return this.brandsService.update(id, updateBrandDto);
    }
    async remove(id) {
        return this.brandsService.remove(id);
    }
};
exports.BrandsController = BrandsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: "Create a new brand" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "Brand created successfully",
        type: brand_response_dto_1.BrandResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 409, description: "Brand with this name already exists" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_brand_dto_1.CreateBrandDto]),
    __metadata("design:returntype", Promise)
], BrandsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all brands" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "List of all brands",
        type: [brand_response_dto_1.BrandResponseDto],
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BrandsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get a brand by ID" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Brand ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Brand found",
        type: brand_response_dto_1.BrandResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Brand not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BrandsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update a brand" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Brand ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Brand updated successfully",
        type: brand_response_dto_1.BrandResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Brand not found" }),
    (0, swagger_1.ApiResponse)({ status: 409, description: "Brand with this name already exists" }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_brand_dto_1.UpdateBrandDto]),
    __metadata("design:returntype", Promise)
], BrandsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: "Delete a brand" }),
    (0, swagger_1.ApiParam)({ name: "id", description: "Brand ID" }),
    (0, swagger_1.ApiResponse)({ status: 204, description: "Brand deleted successfully" }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Brand not found" }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BrandsController.prototype, "remove", null);
exports.BrandsController = BrandsController = __decorate([
    (0, swagger_1.ApiTags)("brands"),
    (0, common_1.Controller)("brands"),
    __metadata("design:paramtypes", [brands_service_1.BrandsService])
], BrandsController);
//# sourceMappingURL=brands.controller.js.map