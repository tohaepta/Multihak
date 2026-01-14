declare class CarouselCategoryGamesResponseDto {
    id: string;
    games: string[];
}
declare class FooterLinkResponseDto {
    label: string;
    href: string;
}
declare class SupportLinkResponseDto {
    label: string;
    href: string;
}
declare class FooterLabelResponseDto {
    label: string;
    href?: string;
}
export declare class SettingsResponseDto {
    id: string;
    sellerId?: string;
    howToBuyVideoUrl?: string;
    howToBuyVideoThumbnail?: string;
    gameIdsForIcons?: string[];
    gameIdsForCarousel?: CarouselCategoryGamesResponseDto[];
    footerLinks?: FooterLinkResponseDto[];
    footerLabels?: FooterLabelResponseDto[];
    supportLink?: string;
    supportLinks?: SupportLinkResponseDto[];
    iconUrl?: string;
    mainPageTitle?: string;
    mainPageDescription?: string;
    siteName?: string;
    createdAt: Date;
    updatedAt: Date;
}
export {};
