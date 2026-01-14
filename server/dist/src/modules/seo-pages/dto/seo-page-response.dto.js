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
exports.SeoPageResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class SeoPageResponseDto {
}
exports.SeoPageResponseDto = SeoPageResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "SEO page ID",
        example: "ckp1f8qkz0000abcdefgh",
    }),
    __metadata("design:type", String)
], SeoPageResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Page type",
        example: "home",
        enum: ["home", "games", "faq"],
    }),
    __metadata("design:type", String)
], SeoPageResponseDto.prototype, "pageType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Array of SEO keywords",
        example: ["купить читы", "лучшие читы для игр", "анти-чит система"],
        type: [String],
    }),
    __metadata("design:type", Array)
], SeoPageResponseDto.prototype, "keywords", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Creation date",
        example: "2023-01-01T00:00:00.000Z",
    }),
    __metadata("design:type", Date)
], SeoPageResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Last update date",
        example: "2023-01-01T00:00:00.000Z",
    }),
    __metadata("design:type", Date)
], SeoPageResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=seo-page-response.dto.js.map