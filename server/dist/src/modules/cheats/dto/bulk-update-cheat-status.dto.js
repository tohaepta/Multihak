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
exports.BulkUpdateCheatStatusDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const create_cheat_dto_1 = require("./create-cheat.dto");
class BulkUpdateCheatStatusDto {
}
exports.BulkUpdateCheatStatusDto = BulkUpdateCheatStatusDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Array of cheat IDs to update",
        example: ["clx1234567890abcdef", "clx9876543210fedcba"],
        type: [String],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], BulkUpdateCheatStatusDto.prototype, "ids", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "New status for all selected cheats",
        enum: create_cheat_dto_1.CheatStatus,
        example: create_cheat_dto_1.CheatStatus.AVAILABLE,
    }),
    (0, class_validator_1.IsEnum)(create_cheat_dto_1.CheatStatus),
    __metadata("design:type", String)
], BulkUpdateCheatStatusDto.prototype, "status", void 0);
//# sourceMappingURL=bulk-update-cheat-status.dto.js.map