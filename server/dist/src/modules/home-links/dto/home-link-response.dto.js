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
exports.HomeLinkResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class HomeLinkResponseDto {
}
exports.HomeLinkResponseDto = HomeLinkResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Home link ID",
        example: "cm0q8x8x8x8x8x8x8x8x8",
    }),
    __metadata("design:type", String)
], HomeLinkResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link title",
        example: "Новые релизы",
    }),
    __metadata("design:type", String)
], HomeLinkResponseDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link URL",
        example: "/new-releases",
    }),
    __metadata("design:type", String)
], HomeLinkResponseDto.prototype, "url", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link description",
        example: "Посмотрите наши свежие обновления",
    }),
    __metadata("design:type", Object)
], HomeLinkResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Is link active",
        example: true,
    }),
    __metadata("design:type", Boolean)
], HomeLinkResponseDto.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Sort order",
        example: 0,
    }),
    __metadata("design:type", Number)
], HomeLinkResponseDto.prototype, "sortOrder", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link creation date",
        example: "2023-12-01T10:00:00.000Z",
    }),
    __metadata("design:type", Date)
], HomeLinkResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link last update date",
        example: "2023-12-01T10:00:00.000Z",
    }),
    __metadata("design:type", Date)
], HomeLinkResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=home-link-response.dto.js.map