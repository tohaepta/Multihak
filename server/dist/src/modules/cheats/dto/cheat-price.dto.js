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
exports.CheatPriceDto = exports.PriceCurrency = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var PriceCurrency;
(function (PriceCurrency) {
    PriceCurrency["RUB"] = "RUB";
    PriceCurrency["USD"] = "USD";
})(PriceCurrency || (exports.PriceCurrency = PriceCurrency = {}));
class CheatPriceDto {
}
exports.CheatPriceDto = CheatPriceDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Price amount (null for 'coming soon' items)",
        example: 170,
        required: false,
        nullable: true,
    }),
    (0, class_validator_1.ValidateIf)((o) => o.amount !== null),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CheatPriceDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Price currency",
        enum: PriceCurrency,
        example: PriceCurrency.RUB,
    }),
    (0, class_validator_1.IsEnum)(PriceCurrency),
    __metadata("design:type", String)
], CheatPriceDto.prototype, "currency", void 0);
//# sourceMappingURL=cheat-price.dto.js.map