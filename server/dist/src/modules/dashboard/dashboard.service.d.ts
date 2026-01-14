import { PrismaService } from "../../shared/prisma/prisma.service";
import { DashboardStatsDto } from "./dto/dashboard-stats.dto";
export declare class DashboardService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getStats(): Promise<DashboardStatsDto>;
}
