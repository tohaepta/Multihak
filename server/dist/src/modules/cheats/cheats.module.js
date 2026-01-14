"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheatsModule = void 0;
const common_1 = require("@nestjs/common");
const cheats_controller_1 = require("./cheats.controller");
const cheats_service_1 = require("./cheats.service");
const prisma_module_1 = require("../../shared/prisma/prisma.module");
const minio_module_1 = require("../../shared/minio/minio.module");
let CheatsModule = class CheatsModule {
};
exports.CheatsModule = CheatsModule;
exports.CheatsModule = CheatsModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule, minio_module_1.MinioModule],
        controllers: [cheats_controller_1.CheatsController],
        providers: [cheats_service_1.CheatsService],
        exports: [cheats_service_1.CheatsService],
    })
], CheatsModule);
//# sourceMappingURL=cheats.module.js.map