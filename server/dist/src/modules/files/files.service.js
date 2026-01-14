"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilesService = void 0;
const common_1 = require("@nestjs/common");
const minio_service_1 = require("../../shared/minio/minio.service");
const crypto = __importStar(require("crypto"));
const path = __importStar(require("path"));
let FilesService = class FilesService {
    constructor(minioService) {
        this.minioService = minioService;
    }
    async uploadPublicFile(file) {
        const bucket = this.minioService.getPublicBucket();
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const uuid = crypto.randomUUID();
        const ext = path.extname(file.originalname);
        const objectKey = `games/${year}/${month}/${day}/${uuid}${ext}`;
        await this.minioService.uploadFile(bucket, objectKey, file.buffer, {
            "Content-Type": file.mimetype,
            "Original-Name": file.originalname,
        });
        const url = this.minioService.getPublicUrl(objectKey);
        return {
            url,
            key: objectKey,
        };
    }
    async uploadCheatImage(file) {
        const bucket = this.minioService.getPublicBucket();
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const uuid = crypto.randomUUID();
        const ext = path.extname(file.originalname);
        const objectKey = `cheats/${year}/${month}/${day}/${uuid}${ext}`;
        await this.minioService.uploadFile(bucket, objectKey, file.buffer, {
            "Content-Type": file.mimetype,
            "Original-Name": file.originalname,
        });
        const url = this.minioService.getPublicUrl(objectKey);
        return {
            url,
            key: objectKey,
        };
    }
};
exports.FilesService = FilesService;
exports.FilesService = FilesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [minio_service_1.MinioService])
], FilesService);
//# sourceMappingURL=files.service.js.map