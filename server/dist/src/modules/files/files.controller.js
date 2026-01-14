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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilesController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const files_service_1 = require("./files.service");
const jwt_auth_guard_1 = require("../../modules/auth/guards/jwt-auth.guard");
let FilesController = class FilesController {
    constructor(filesService) {
        this.filesService = filesService;
    }
    async uploadFile(file) {
        if (!file) {
            throw new common_1.BadRequestException("Файл не предоставлен");
        }
        const isVideo = file.mimetype === "video/mp4" || file.mimetype === "video/mpeg";
        const isImage = ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.mimetype);
        if (!isVideo && !isImage) {
            throw new common_1.BadRequestException("Разрешены только изображения (JPEG, PNG, WebP) и видео (MP4, MPEG)");
        }
        if (isVideo) {
            const maxVideoSize = 30 * 1024 * 1024;
            if (file.size > maxVideoSize) {
                throw new common_1.BadRequestException("Размер видео превышает лимит 30MB");
            }
        }
        if (isImage) {
            const maxImageSize = 4 * 1024 * 1024;
            if (file.size > maxImageSize) {
                throw new common_1.BadRequestException("Размер изображения превышает лимит 4MB");
            }
        }
        return this.filesService.uploadPublicFile(file);
    }
    async uploadCheatImage(file) {
        if (!file) {
            throw new common_1.BadRequestException("Файл не предоставлен");
        }
        const maxSize = 4 * 1024 * 1024;
        if (file.size > maxSize) {
            throw new common_1.BadRequestException("Размер изображения превышает лимит 4MB");
        }
        const allowedMimeTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
        if (!allowedMimeTypes.includes(file.mimetype)) {
            throw new common_1.BadRequestException("Разрешены только изображения (JPEG, PNG, WebP)");
        }
        return this.filesService.uploadCheatImage(file);
    }
};
exports.FilesController = FilesController;
__decorate([
    (0, common_1.Post)("upload"),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("file", {
        limits: {
            fileSize: 50 * 1024 * 1024,
        },
    })),
    (0, swagger_1.ApiOperation)({ summary: "Upload a file to MinIO" }),
    (0, swagger_1.ApiConsumes)("multipart/form-data"),
    (0, swagger_1.ApiBody)({
        schema: {
            type: "object",
            properties: {
                file: {
                    type: "string",
                    format: "binary",
                },
                bucket: {
                    type: "string",
                    enum: ["public", "private", "media"],
                    description: "Bucket type: public, private, or media",
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "File uploaded successfully",
        schema: {
            type: "object",
            properties: {
                url: { type: "string" },
                key: { type: "string" },
            },
        },
    }),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FilesController.prototype, "uploadFile", null);
__decorate([
    (0, common_1.Post)("upload/cheat-image"),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("file", {
        limits: {
            fileSize: 50 * 1024 * 1024,
        },
    })),
    (0, swagger_1.ApiOperation)({ summary: "Upload a cheat image to MinIO" }),
    (0, swagger_1.ApiConsumes)("multipart/form-data"),
    (0, swagger_1.ApiBody)({
        schema: {
            type: "object",
            properties: {
                file: {
                    type: "string",
                    format: "binary",
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Cheat image uploaded successfully",
        schema: {
            type: "object",
            properties: {
                url: { type: "string" },
                key: { type: "string" },
            },
        },
    }),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FilesController.prototype, "uploadCheatImage", null);
exports.FilesController = FilesController = __decorate([
    (0, swagger_1.ApiTags)("files"),
    (0, common_1.Controller)("files"),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [files_service_1.FilesService])
], FilesController);
//# sourceMappingURL=files.controller.js.map