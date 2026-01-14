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
exports.FaqResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class FaqResponseDto {
}
exports.FaqResponseDto = FaqResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "FAQ ID",
        example: "ckp1f8qkz0000abcdefgh",
    }),
    __metadata("design:type", String)
], FaqResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "FAQ question",
        example: "Какие способы оплаты вы принимаете?",
    }),
    __metadata("design:type", String)
], FaqResponseDto.prototype, "question", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "FAQ answer",
        example: "Мы принимаем различные способы оплаты, включая кредитные карты, PayPal и криптовалюту.",
    }),
    __metadata("design:type", String)
], FaqResponseDto.prototype, "answer", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Is FAQ active",
        example: true,
    }),
    __metadata("design:type", Boolean)
], FaqResponseDto.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Sort order",
        example: 0,
    }),
    __metadata("design:type", Number)
], FaqResponseDto.prototype, "sortOrder", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Creation date",
        example: "2023-01-01T00:00:00.000Z",
    }),
    __metadata("design:type", Date)
], FaqResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Last update date",
        example: "2023-01-01T00:00:00.000Z",
    }),
    __metadata("design:type", Date)
], FaqResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=faq-response.dto.js.map