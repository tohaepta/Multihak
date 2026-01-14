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
exports.UpdateGameDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class UpdateGameDto {
}
exports.UpdateGameDto = UpdateGameDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game name",
        example: "Battlefield 2042",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateGameDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game color theme (hex code)",
        example: "#FF5733",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateGameDto.prototype, "color", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game category ID",
        example: "cm0q8x8x8x8x8x8x8x8x8",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateGameDto.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game image URL",
        example: "/images/games/battlefield-2042.png",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateGameDto.prototype, "image", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game background image URL (jpg, jpeg, png)",
        example: "/images/games/battlefield-2042-background.jpg",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateGameDto.prototype, "backgroundImage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game icon image URL",
        example: "/images/games/battlefield-2042-icon.png",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateGameDto.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "SEO keywords text for search engines",
        example: "battlefield 2042 cheats, battlefield 2042 hacks, battlefield 2042 aimbot",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateGameDto.prototype, "seoText", void 0);
//# sourceMappingURL=update-game.dto.js.map