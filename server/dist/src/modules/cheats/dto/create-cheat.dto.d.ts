import { CheatPriceDto } from "./cheat-price.dto";
import { BreadcrumbItemDto } from "./breadcrumb-item.dto";
import { FunctionCategoryDto } from "./function-category.dto";
import { PricingPlanDto } from "./pricing-plan.dto";
import { ReviewDigitalSellerDto } from "./review-digital-seller.dto";
export declare enum CheatStatus {
    AVAILABLE = "AVAILABLE",
    UPDATING = "UPDATING",
    FROZEN = "FROZEN",
    DRAFT = "DRAFT"
}
export declare class CreateCheatDto {
    gameId: string;
    name?: string;
    brandId: string;
    cheatDigitId?: string;
    reviewDigitalSeller?: ReviewDigitalSellerDto[];
    description?: string;
    descriptionMarkdown?: string;
    seoText?: string;
    circularText?: string;
    image?: string;
    circularImage?: string;
    backgroundImage?: string;
    price: CheatPriceDto;
    productName: string;
    windowsVersion?: string;
    gameVersion?: string;
    gameMode?: string;
    processors?: string;
    supportedSystems?: string[];
    buttonText?: string;
    breadcrumbs: BreadcrumbItemDto[];
    videoUrl?: string;
    videoThumbnail?: string;
    screenshots?: string[];
    functions?: FunctionCategoryDto[];
    pricingPlans?: PricingPlanDto[];
    isNew?: boolean;
    isComingSoon?: boolean;
    status?: CheatStatus;
}
