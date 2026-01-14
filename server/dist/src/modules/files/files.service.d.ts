import { MinioService } from "../../shared/minio/minio.service";
export declare class FilesService {
    private readonly minioService;
    constructor(minioService: MinioService);
    uploadPublicFile(file: Express.Multer.File): Promise<{
        url: string;
        key: string;
    }>;
    uploadCheatImage(file: Express.Multer.File): Promise<{
        url: string;
        key: string;
    }>;
}
