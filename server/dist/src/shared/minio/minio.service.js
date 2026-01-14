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
var MinioService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinioService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const minio_1 = require("minio");
const stream_1 = require("stream");
let MinioService = MinioService_1 = class MinioService {
    constructor(config) {
        this.config = config;
        this.logger = new common_1.Logger(MinioService_1.name);
        const useSSLValue = this.config.get("MINIO_USE_SSL");
        const useSSL = useSSLValue === "true" || useSSLValue === "1";
        const endpoint = this.config.getOrThrow("MINIO_ENDPOINT");
        const port = parseInt(this.config.getOrThrow("MINIO_PORT"), 10);
        const accessKeyRaw = this.config.getOrThrow("MINIO_ACCESS_KEY");
        const secretKeyRaw = this.config.getOrThrow("MINIO_SECRET_KEY");
        const accessKey = accessKeyRaw.trim();
        const secretKey = secretKeyRaw.trim();
        if (!accessKey || !secretKey) {
            throw new Error("MinIO credentials are empty. Please check MINIO_ACCESS_KEY and MINIO_SECRET_KEY environment variables.");
        }
        this.logger.log(`MinIO Configuration: endpoint=${endpoint}, port=${port}, useSSL=${useSSL}`);
        this.logger.log(`MinIO Credentials: accessKey length=${accessKey.length}, secretKey length=${secretKey.length}`);
        this.logger.log(`MinIO AccessKey (first 3 chars): ${accessKey.substring(0, 3)}...`);
        const clientConfig = {
            endPoint: endpoint,
            port: port,
            useSSL,
            accessKey: accessKey,
            secretKey: secretKey,
        };
        this.client = new minio_1.Client(clientConfig);
        this.publicBucket = this.config.getOrThrow("MINIO_BUCKET_PUBLIC");
        this.privateBucket = this.config.getOrThrow("MINIO_BUCKET_PRIVATE");
        this.mediaBucket = this.config.get("MINIO_BUCKET_MEDIA") || "media";
        const publicUrl = this.config.get("MINIO_PUBLIC_URL");
        if (publicUrl) {
            this.publicUrl = publicUrl.endsWith("/") ? publicUrl.slice(0, -1) : publicUrl;
        }
        else {
            const endpoint = this.config.get("MINIO_ENDPOINT") || "localhost";
            const port = this.config.get("MINIO_PORT") || "9000";
            const protocol = useSSL ? "https" : "http";
            this.publicUrl = `${protocol}://${endpoint === "minio" ? "localhost" : endpoint}:${port}`;
        }
    }
    async onModuleInit() {
        try {
            const buckets = await this.client.listBuckets();
            this.logger.log(`MinIO connection successful. Found ${buckets.length} buckets.`);
            if (buckets.length > 0) {
                this.logger.log(`Existing buckets: ${buckets.map((b) => b.name).join(", ")}`);
            }
        }
        catch (error) {
            this.logger.error("MinIO connection failed during initialization");
            this.logger.error(`Error message: ${error?.message || "Unknown error"}`);
            this.logger.error(`Error code: ${error?.code || "N/A"}`);
            this.logger.warn("MinIO connection test failed, but continuing startup. Uploads may fail.");
        }
        await this.ensureBucketsExist();
    }
    async ensureBucketsExist() {
        const buckets = [this.publicBucket, this.privateBucket, this.mediaBucket];
        for (const bucket of buckets) {
            const exists = await this.client.bucketExists(bucket);
            if (!exists) {
                await this.client.makeBucket(bucket);
                this.logger.log(`Bucket '${bucket}' created`);
                if (bucket === this.publicBucket) {
                    const policy = {
                        Version: "2012-10-17",
                        Statement: [
                            {
                                Effect: "Allow",
                                Principal: { AWS: ["*"] },
                                Action: ["s3:GetObject"],
                                Resource: [`arn:aws:s3:::${bucket}/*`],
                            },
                        ],
                    };
                    await this.client.setBucketPolicy(bucket, JSON.stringify(policy));
                    this.logger.log(`Public policy set for bucket '${bucket}'`);
                }
            }
            else {
                this.logger.log(`Bucket '${bucket}' already exists`);
            }
        }
    }
    getClient() {
        return this.client;
    }
    getPublicBucket() {
        return this.publicBucket;
    }
    getPrivateBucket() {
        return this.privateBucket;
    }
    getMediaBucket() {
        return this.mediaBucket;
    }
    async getPresignedUrl(bucket, objectName, expiry = 300) {
        return this.client.presignedGetObject(bucket, objectName, expiry);
    }
    async uploadFile(bucket, objectName, file, metadata) {
        try {
            const bucketExists = await this.client.bucketExists(bucket);
            if (!bucketExists) {
                await this.client.makeBucket(bucket);
                this.logger.log(`Bucket '${bucket}' created during upload`);
            }
            const uploadMetadata = {};
            if (metadata && metadata["Content-Type"]) {
                uploadMetadata["Content-Type"] = String(metadata["Content-Type"]).trim();
            }
            const stream = stream_1.Readable.from(file);
            await this.client.putObject(bucket, objectName, stream, file.length, uploadMetadata);
            this.logger.log(`File uploaded successfully: ${bucket}/${objectName} (size: ${file.length} bytes)`);
            return objectName;
        }
        catch (error) {
            this.logger.error(`Failed to upload file to ${bucket}/${objectName}:`);
            this.logger.error(`Error: ${error?.message || "Unknown error"}`);
            this.logger.error(`Error code: ${error?.code || "N/A"}`);
            if (error?.code === "SignatureDoesNotMatch") {
                const accessKey = this.config.get("MINIO_ACCESS_KEY")?.trim() || "";
                const secretKey = this.config.get("MINIO_SECRET_KEY")?.trim() || "";
                const endpoint = this.config.get("MINIO_ENDPOINT") || "";
                const port = this.config.get("MINIO_PORT") || "";
                this.logger.error("=== Signature Mismatch Debug Info ===");
                this.logger.error(`Endpoint: ${endpoint}:${port}`);
                this.logger.error(`AccessKey length: ${accessKey.length}, starts with: ${accessKey.substring(0, 3)}...`);
                this.logger.error(`SecretKey length: ${secretKey.length}`);
                this.logger.error("Verify credentials match MINIO_ROOT_USER and MINIO_ROOT_PASSWORD in MinIO container");
                this.logger.error("Check for whitespace/newlines in .env file");
                this.logger.error("Ensure system clocks are synchronized");
            }
            throw error;
        }
    }
    async deleteFile(bucket, objectName) {
        await this.client.removeObject(bucket, objectName);
    }
    getPublicUrl(objectKey) {
        return `${this.publicUrl}/${this.publicBucket}/${objectKey}`;
    }
    transformToPublicUrl(url) {
        if (!url) {
            return undefined;
        }
        if (url.startsWith(this.publicUrl)) {
            return url;
        }
        const urlPattern = /\/\/[^\/]+\/([^\/]+\/.+)$/;
        const match = url.match(urlPattern);
        if (match && match[1]) {
            let objectKey = match[1];
            if (objectKey.startsWith(`${this.publicBucket}/`)) {
                objectKey = objectKey.substring(this.publicBucket.length + 1);
            }
            return this.getPublicUrl(objectKey);
        }
        return url;
    }
};
exports.MinioService = MinioService;
exports.MinioService = MinioService = MinioService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MinioService);
//# sourceMappingURL=minio.service.js.map