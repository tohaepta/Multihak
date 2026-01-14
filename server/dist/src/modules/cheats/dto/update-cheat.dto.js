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
exports.UpdateCheatDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const cheat_price_dto_1 = require("./cheat-price.dto");
const breadcrumb_item_dto_1 = require("./breadcrumb-item.dto");
const function_category_dto_1 = require("./function-category.dto");
const pricing_plan_dto_1 = require("./pricing-plan.dto");
const review_digital_seller_dto_1 = require("./review-digital-seller.dto");
const create_cheat_dto_1 = require("./create-cheat.dto");
class UpdateCheatDto {
}
exports.UpdateCheatDto = UpdateCheatDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game ID this cheat belongs to",
        example: "clx1234567890abcdef",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "gameId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Cheat name",
        example: "BTG",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Brand ID",
        example: "clx1234567890abcdef",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "brandId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Digital Seller review information",
        type: [review_digital_seller_dto_1.ReviewDigitalSellerDto],
        example: [{ sellerId: "123456", productId: "789012" }],
        required: false,
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => review_digital_seller_dto_1.ReviewDigitalSellerDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdateCheatDto.prototype, "reviewDigitalSeller", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Cheat ID in Digitseller",
        example: "123456",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "cheatDigitId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Cheat description",
        example: "Ознакомьтесь подробней и приступайте к оплате",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Cheat description in Markdown format",
        example: "# Описание\n\nЭто **важный** текст с форматированием",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "descriptionMarkdown", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "SEO keywords text for search engines",
        example: "aimbot, wallhack, esp, battlefield 2042 cheat",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "seoText", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Circular text for hero section",
        example: "ПРИВАТНЫЕ ЧИТЫ НА САЙТЕ CHITARENA.COM",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "circularText", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Cheat image URL (jpg, jpeg, png)",
        example: "/images/cheats/btg.png",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "image", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Cheat circular image URL (jpg, jpeg, png) - cropped to circle",
        example: "/images/cheats/btg-circular.png",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "circularImage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Cheat background image URL (jpg, jpeg, png)",
        example: "/images/cheats/btg-background.jpg",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "backgroundImage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Cheat price information",
        type: cheat_price_dto_1.CheatPriceDto,
        required: false,
    }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => cheat_price_dto_1.CheatPriceDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", cheat_price_dto_1.CheatPriceDto)
], UpdateCheatDto.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Product name",
        example: "CFFHOOK",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "productName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Supported Windows version",
        example: "Windows 10-11 [1909-23H2]",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "windowsVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Supported game version",
        example: "Steam",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "gameVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Game mode",
        example: "Оконный",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "gameMode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Supported processors",
        example: "Intel и AMD",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "processors", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Supported operating systems",
        example: ["Windows 10", "Windows 11"],
        type: [String],
        required: false,
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdateCheatDto.prototype, "supportedSystems", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Button text",
        example: "ОТЗЫВЫ",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "buttonText", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Breadcrumb items",
        type: [breadcrumb_item_dto_1.BreadcrumbItemDto],
        required: false,
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => breadcrumb_item_dto_1.BreadcrumbItemDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdateCheatDto.prototype, "breadcrumbs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Video URL (mp4)",
        example: "https://example.com/video.mp4",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "videoUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Video thumbnail URL",
        example: "/images/video-thumbnail.jpg",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "videoThumbnail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Screenshot URLs (jpg, jpeg, png)",
        example: ["/images/screenshots/1.jpg", "/images/screenshots/2.jpg"],
        type: [String],
        required: false,
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdateCheatDto.prototype, "screenshots", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Function categories",
        type: [function_category_dto_1.FunctionCategoryDto],
        required: false,
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => function_category_dto_1.FunctionCategoryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdateCheatDto.prototype, "functions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Pricing plans",
        type: [pricing_plan_dto_1.PricingPlanDto],
        required: false,
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => pricing_plan_dto_1.PricingPlanDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdateCheatDto.prototype, "pricingPlans", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Whether this cheat is new",
        example: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateCheatDto.prototype, "isNew", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Whether this cheat is coming soon",
        example: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateCheatDto.prototype, "isComingSoon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Cheat status",
        enum: create_cheat_dto_1.CheatStatus,
        example: create_cheat_dto_1.CheatStatus.AVAILABLE,
        required: false,
    }),
    (0, class_validator_1.IsEnum)(create_cheat_dto_1.CheatStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateCheatDto.prototype, "status", void 0);
//# sourceMappingURL=update-cheat.dto.js.map