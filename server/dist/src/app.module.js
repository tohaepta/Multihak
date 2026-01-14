"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_module_1 = require("./shared/prisma/prisma.module");
const minio_module_1 = require("./shared/minio/minio.module");
const auth_module_1 = require("./modules/auth/auth.module");
const games_module_1 = require("./modules/games/games.module");
const brands_module_1 = require("./modules/brands/brands.module");
const categories_module_1 = require("./modules/categories/categories.module");
const carousel_categories_module_1 = require("./modules/carousel-categories/carousel-categories.module");
const cheats_module_1 = require("./modules/cheats/cheats.module");
const files_module_1 = require("./modules/files/files.module");
const dashboard_module_1 = require("./modules/dashboard/dashboard.module");
const settings_module_1 = require("./modules/settings/settings.module");
const home_links_module_1 = require("./modules/home-links/home-links.module");
const faqs_module_1 = require("./modules/faqs/faqs.module");
const seo_pages_module_1 = require("./modules/seo-pages/seo-pages.module");
const health_module_1 = require("./modules/health/health.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: [".env.local", ".env"],
            }),
            prisma_module_1.PrismaModule,
            minio_module_1.MinioModule,
            auth_module_1.AuthModule,
            games_module_1.GamesModule,
            brands_module_1.BrandsModule,
            categories_module_1.CategoriesModule,
            carousel_categories_module_1.CarouselCategoriesModule,
            cheats_module_1.CheatsModule,
            files_module_1.FilesModule,
            dashboard_module_1.DashboardModule,
            settings_module_1.SettingsModule,
            home_links_module_1.HomeLinksModule,
            faqs_module_1.FaqsModule,
            seo_pages_module_1.SeoPagesModule,
            health_module_1.HealthModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map