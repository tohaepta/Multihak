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
exports.DashboardStatsDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class DashboardStatsDto {
}
exports.DashboardStatsDto = DashboardStatsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Total number of cheats" }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "totalCheats", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Total number of games" }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "totalGames", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Number of available cheats" }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "availableCheats", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Number of updating cheats" }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "updatingCheats", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: "Number of frozen cheats" }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "frozenCheats", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Total sales count (placeholder - can be calculated from orders if exists)",
    }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "totalSales", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Total revenue (placeholder - can be calculated from orders if exists)",
    }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "totalRevenue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Active users count (placeholder - can be calculated from users if exists)",
    }),
    __metadata("design:type", Number)
], DashboardStatsDto.prototype, "activeUsers", void 0);
//# sourceMappingURL=dashboard-stats.dto.js.map