import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getPerformance(vehicleId: string): Promise<{
        vehicleId: string;
        timeframe: string;
        totalAcConsumed: number;
        totalDcDelivered: number;
        efficiencyRatio: number;
        avgBatteryTemp: number;
    }>;
}
