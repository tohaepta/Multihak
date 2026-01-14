import { SettingsService } from "./settings.service";
import { UpdateSettingsDto } from "./dto/update-settings.dto";
import { SettingsResponseDto } from "./dto/settings-response.dto";
export declare class SettingsController {
    private readonly settingsService;
    constructor(settingsService: SettingsService);
    getSettings(): Promise<SettingsResponseDto>;
    updateSettings(updateSettingsDto: UpdateSettingsDto): Promise<SettingsResponseDto>;
}
