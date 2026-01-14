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
exports.PricingPlanDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const cheat_price_dto_1 = require("./cheat-price.dto");
class PricingPlanDto {
}
exports.PricingPlanDto = PricingPlanDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Pricing plan ID",
        example: "plan-1-day",
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], PricingPlanDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Duration display text",
        example: "1 день",
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], PricingPlanDto.prototype, "duration", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Duration in days",
        example: 1,
    }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], PricingPlanDto.prototype, "durationDays", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Price amount",
        example: 170,
    }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], PricingPlanDto.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Price currency",
        enum: cheat_price_dto_1.PriceCurrency,
        example: cheat_price_dto_1.PriceCurrency.RUB,
    }),
    (0, class_validator_1.IsEnum)(cheat_price_dto_1.PriceCurrency),
    __metadata("design:type", String)
], PricingPlanDto.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Plan image URL",
        example: "/images/pricing/1-day.png",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PricingPlanDto.prototype, "image", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Whether the plan is available",
        example: true,
    }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PricingPlanDto.prototype, "isAvailable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Redirect URL for purchase button",
        example: "https://example.com/buy",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PricingPlanDto.prototype, "redirectUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Plan description",
        example: "Best value for long-term use",
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PricingPlanDto.prototype, "description", void 0);
//# sourceMappingURL=pricing-plan.dto.js.map