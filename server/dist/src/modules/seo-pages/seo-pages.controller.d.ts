import { SeoPagesService } from "./seo-pages.service";
import { UpdateSeoPageDto } from "./dto/update-seo-page.dto";
import { SeoPageResponseDto } from "./dto/seo-page-response.dto";
export declare class SeoPagesController {
    private readonly seoPagesService;
    constructor(seoPagesService: SeoPagesService);
    findByPageType(pageType: string): Promise<SeoPageResponseDto | null>;
    updateByPageType(pageType: string, updateSeoPageDto: UpdateSeoPageDto): Promise<SeoPageResponseDto>;
    findAll(): Promise<SeoPageResponseDto[]>;
}
