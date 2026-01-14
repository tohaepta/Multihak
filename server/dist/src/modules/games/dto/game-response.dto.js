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
exports.GameResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class GameResponseDto {
}
exports.GameResponseDto = GameResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game unique identifier",
        example: "clx1234567890abcdef",
    }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game name",
        example: "Battlefield 2042",
    }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game color theme (hex code)",
        example: "#FF5733",
    }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game category ID",
        example: "cm0q8x8x8x8x8x8x8x8x8",
        required: false,
    }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game category name",
        example: "Shooter",
        required: false,
    }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "categoryName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game image URL",
        example: "/images/games/battlefield-2042.png",
        required: false,
    }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "image", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game background image URL (jpg, jpeg, png)",
        example: "/images/games/battlefield-2042-background.jpg",
        required: false,
    }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "backgroundImage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game icon image URL",
        example: "/images/games/battlefield-2042-icon.png",
        required: false,
    }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "SEO keywords text for search engines",
        example: "battlefield 2042 cheats, battlefield 2042 hacks, battlefield 2042 aimbot",
        required: false,
    }),
    __metadata("design:type", String)
], GameResponseDto.prototype, "seoText", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Creation timestamp",
        example: "2024-01-01T00:00:00.000Z",
    }),
    __metadata("design:type", Date)
], GameResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Last update timestamp",
        example: "2024-01-01T00:00:00.000Z",
    }),
    __metadata("design:type", Date)
], GameResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=game-response.dto.js.map