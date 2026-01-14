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
exports.CarouselCategoryResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CarouselCategoryResponseDto {
}
exports.CarouselCategoryResponseDto = CarouselCategoryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Carousel category ID",
        example: "cm0q8x8x8x8x8x8x8x8x8",
    }),
    __metadata("design:type", String)
], CarouselCategoryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Carousel category name",
        example: "Featured Games",
    }),
    __metadata("design:type", String)
], CarouselCategoryResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Carousel category creation date",
        example: "2023-12-01T10:00:00.000Z",
    }),
    __metadata("design:type", Date)
], CarouselCategoryResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Carousel category last update date",
        example: "2023-12-01T10:00:00.000Z",
    }),
    __metadata("design:type", Date)
], CarouselCategoryResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=carousel-category-response.dto.js.map