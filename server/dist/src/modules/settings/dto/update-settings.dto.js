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
exports.UpdateSettingsDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class CarouselCategoryGamesDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Carousel category ID",
        example: "clx1234567890abcdef",
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CarouselCategoryGamesDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game IDs for this carousel category",
        example: ["clx1234567890abcdef", "clx0987654321fedcba"],
        type: [String],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], CarouselCategoryGamesDto.prototype, "games", void 0);
class FooterLinkDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link label/text",
        example: "Discord",
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FooterLinkDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link URL",
        example: "https://discord.gg/example",
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FooterLinkDto.prototype, "href", void 0);
class SupportLinkDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link label/text",
        example: "Техническая поддержка",
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SupportLinkDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link URL",
        example: "https://discord.gg/support",
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SupportLinkDto.prototype, "href", void 0);
class FooterLabelDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Label text",
        example: "© Official email address of our site",
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FooterLabelDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Optional link URL",
        example: "mailto:example@email.com",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FooterLabelDto.prototype, "href", void 0);
class UpdateSettingsDto {
}
exports.UpdateSettingsDto = UpdateSettingsDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Seller ID",
        example: "3331046",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "sellerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "How to buy video URL",
        example: "/videos/how-to-buy.mp4",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "howToBuyVideoUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "How to buy video thumbnail URL",
        example: "/images/how-to-buy-thumbnail.jpg",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "howToBuyVideoThumbnail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game circular icons URLs",
        example: ["/images/game1-circular.png", "/images/game2-circular.png"],
        type: [String],
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], UpdateSettingsDto.prototype, "gameIdsForIcons", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Carousel categories with their games",
        example: [
            {
                id: "clx1234567890abcdef",
                games: ["clx1234567890abcdef", "clx0987654321fedcba"],
            },
        ],
        type: [CarouselCategoryGamesDto],
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CarouselCategoryGamesDto),
    __metadata("design:type", Array)
], UpdateSettingsDto.prototype, "gameIdsForCarousel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Footer links array",
        type: [FooterLinkDto],
        example: [
            { label: "Discord", href: "https://discord.gg/example" },
            { label: "Telegram", href: "https://t.me/example" },
        ],
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => FooterLinkDto),
    __metadata("design:type", Object)
], UpdateSettingsDto.prototype, "footerLinks", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Footer labels array",
        type: [FooterLabelDto],
        example: [
            { label: "© Official email address of our site" },
            { label: "Chitarena@yandex.ru", href: "mailto:Chitarena@yandex.ru" },
        ],
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => FooterLabelDto),
    __metadata("design:type", Object)
], UpdateSettingsDto.prototype, "footerLabels", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Support link URL",
        example: "https://discord.gg/support",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "supportLink", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Support links array",
        type: [SupportLinkDto],
        example: [
            { label: "Техническая поддержка", href: "https://discord.gg/support" },
            { label: "Связь с администратором", href: "https://t.me/admin" },
        ],
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SupportLinkDto),
    __metadata("design:type", Object)
], UpdateSettingsDto.prototype, "supportLinks", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Icon URL",
        example: "/images/icon.png",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "iconUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Main page title text",
        example: "Приватные DLC",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "mainPageTitle", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Main page description text",
        example: "Сейчас на сайте нет контента который вы ищите. Мы работаем на решением проблем.",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "mainPageDescription", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Site name",
        example: "CheatArena",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateSettingsDto.prototype, "siteName", void 0);
//# sourceMappingURL=update-settings.dto.js.map