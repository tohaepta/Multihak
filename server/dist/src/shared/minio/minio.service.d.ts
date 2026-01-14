import { OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Client } from "minio";
export declare class MinioService implements OnModuleInit {
    private readonly config;
    private readonly logger;
    private readonly client;
    private readonly publicBucket;
    private readonly privateBucket;
    private readonly mediaBucket;
    private readonly publicUrl;
    constructor(config: ConfigService);
    onModuleInit(): Promise<void>;
    private ensureBucketsExist;
    getClient(): Client;
    getPublicBucket(): string;
    getPrivateBucket(): string;
    getMediaBucket(): string;
    getPresignedUrl(bucket: string, objectName: string, expiry?: number): Promise<string>;
    uploadFile(bucket: string, objectName: string, file: Buffer, metadata?: Record<string, string>): Promise<string>;
    deleteFile(bucket: string, objectName: string): Promise<void>;
    getPublicUrl(objectKey: string): string;
    transformToPublicUrl(url: string | null | undefined): string | undefined;
}
