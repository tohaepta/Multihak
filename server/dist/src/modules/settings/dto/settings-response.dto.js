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
exports.SettingsResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CarouselCategoryGamesResponseDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Carousel category ID",
        example: "clx1234567890abcdef",
    }),
    __metadata("design:type", String)
], CarouselCategoryGamesResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game IDs for this carousel category",
        example: ["clx1234567890abcdef", "clx0987654321fedcba"],
        type: [String],
    }),
    __metadata("design:type", Array)
], CarouselCategoryGamesResponseDto.prototype, "games", void 0);
class FooterLinkResponseDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link label/text",
        example: "Discord",
    }),
    __metadata("design:type", String)
], FooterLinkResponseDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link URL",
        example: "https://discord.gg/example",
    }),
    __metadata("design:type", String)
], FooterLinkResponseDto.prototype, "href", void 0);
class SupportLinkResponseDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link label/text",
        example: "Техническая поддержка",
    }),
    __metadata("design:type", String)
], SupportLinkResponseDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link URL",
        example: "https://discord.gg/support",
    }),
    __metadata("design:type", String)
], SupportLinkResponseDto.prototype, "href", void 0);
class FooterLabelResponseDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Label text",
        example: "© Official email address of our site",
    }),
    __metadata("design:type", String)
], FooterLabelResponseDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Optional link URL",
        example: "mailto:example@email.com",
        required: false,
    }),
    __metadata("design:type", String)
], FooterLabelResponseDto.prototype, "href", void 0);
class SettingsResponseDto {
}
exports.SettingsResponseDto = SettingsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Settings unique identifier",
        example: "clx1234567890abcdef",
    }),
    __metadata("design:type", String)
], SettingsResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Seller ID",
        example: "3331046",
        required: false,
    }),
    __metadata("design:type", String)
], SettingsResponseDto.prototype, "sellerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "How to buy video URL",
        example: "/videos/how-to-buy.mp4",
        required: false,
    }),
    __metadata("design:type", String)
], SettingsResponseDto.prototype, "howToBuyVideoUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "How to buy video thumbnail URL",
        example: "/images/how-to-buy-thumbnail.jpg",
        required: false,
    }),
    __metadata("design:type", String)
], SettingsResponseDto.prototype, "howToBuyVideoThumbnail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game circular icons URLs",
        example: ["/images/game1-circular.png", "/images/game2-circular.png"],
        type: [String],
        required: false,
    }),
    __metadata("design:type", Array)
], SettingsResponseDto.prototype, "gameIdsForIcons", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Carousel categories with their games",
        example: [
            {
                id: "clx1234567890abcdef",
                games: ["clx1234567890abcdef", "clx0987654321fedcba"],
            },
        ],
        type: [CarouselCategoryGamesResponseDto],
        required: false,
    }),
    __metadata("design:type", Array)
], SettingsResponseDto.prototype, "gameIdsForCarousel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Footer links array",
        type: [FooterLinkResponseDto],
        example: [
            { label: "Discord", href: "https://discord.gg/example" },
            { label: "Telegram", href: "https://t.me/example" },
        ],
        required: false,
    }),
    __metadata("design:type", Array)
], SettingsResponseDto.prototype, "footerLinks", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Footer labels array",
        type: [FooterLabelResponseDto],
        example: [
            { label: "© Official email address of our site" },
            { label: "Chitarena@yandex.ru", href: "mailto:Chitarena@yandex.ru" },
        ],
        required: false,
    }),
    __metadata("design:type", Array)
], SettingsResponseDto.prototype, "footerLabels", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Support link URL",
        example: "https://discord.gg/support",
        required: false,
    }),
    __metadata("design:type", String)
], SettingsResponseDto.prototype, "supportLink", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Support links array",
        type: [SupportLinkResponseDto],
        example: [
            { label: "Техническая поддержка", href: "https://discord.gg/support" },
            { label: "Связь с администратором", href: "https://t.me/admin" },
        ],
        required: false,
    }),
    __metadata("design:type", Array)
], SettingsResponseDto.prototype, "supportLinks", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Icon URL",
        example: "/images/icon.png",
        required: false,
    }),
    __metadata("design:type", String)
], SettingsResponseDto.prototype, "iconUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Main page title text",
        example: "Приватные DLC",
        required: false,
    }),
    __metadata("design:type", String)
], SettingsResponseDto.prototype, "mainPageTitle", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Main page description text",
        example: "Сейчас на сайте нет контента который вы ищите. Мы работаем на решением проблем.",
        required: false,
    }),
    __metadata("design:type", String)
], SettingsResponseDto.prototype, "mainPageDescription", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Site name",
        example: "CheatArena",
        required: false,
    }),
    __metadata("design:type", String)
], SettingsResponseDto.prototype, "siteName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Creation timestamp",
        example: "2024-01-01T00:00:00.000Z",
    }),
    __metadata("design:type", Date)
], SettingsResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Last update timestamp",
        example: "2024-01-01T00:00:00.000Z",
    }),
    __metadata("design:type", Date)
], SettingsResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=settings-response.dto.js.map