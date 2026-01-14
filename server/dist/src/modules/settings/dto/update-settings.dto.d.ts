declare class CarouselCategoryGamesDto {
    id: string;
    games: string[];
}
declare class FooterLinkDto {
    label: string;
    href: string;
}
declare class SupportLinkDto {
    label: string;
    href: string;
}
declare class FooterLabelDto {
    label: string;
    href?: string;
}
export declare class UpdateSettingsDto {
    sellerId?: string;
    howToBuyVideoUrl?: string;
    howToBuyVideoThumbnail?: string;
    gameIdsForIcons?: string[];
    gameIdsForCarousel?: CarouselCategoryGamesDto[];
    footerLinks?: FooterLinkDto[] | null;
    footerLabels?: FooterLabelDto[] | null;
    supportLink?: string;
    supportLinks?: SupportLinkDto[] | null;
    iconUrl?: string;
    mainPageTitle?: string;
    mainPageDescription?: string;
    siteName?: string;
}
export {};
