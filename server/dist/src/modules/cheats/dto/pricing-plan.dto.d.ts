import { PriceCurrency } from "./cheat-price.dto";
export declare class PricingPlanDto {
    id: string;
    duration: string;
    durationDays: number;
    price: number;
    currency: PriceCurrency;
    image?: string;
    isAvailable: boolean;
    redirectUrl?: string;
    description?: string;
}
