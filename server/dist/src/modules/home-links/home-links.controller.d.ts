import { HomeLinksService } from "./home-links.service";
import { CreateHomeLinkDto } from "./dto/create-home-link.dto";
import { UpdateHomeLinkDto } from "./dto/update-home-link.dto";
import { HomeLinkResponseDto } from "./dto/home-link-response.dto";
export declare class HomeLinksController {
    private readonly homeLinksService;
    constructor(homeLinksService: HomeLinksService);
    create(createHomeLinkDto: CreateHomeLinkDto): Promise<HomeLinkResponseDto>;
    findAll(): Promise<HomeLinkResponseDto[]>;
    findActive(): Promise<HomeLinkResponseDto[]>;
    findOne(id: string): Promise<HomeLinkResponseDto>;
    update(id: string, updateHomeLinkDto: UpdateHomeLinkDto): Promise<HomeLinkResponseDto>;
    remove(id: string): Promise<void>;
}
