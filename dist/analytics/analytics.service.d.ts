import { MeterTelemetry } from '../models/meter-telemetry.model';
import { VehicleTelemetry } from '../models/vehicle-telemetry.model';
export declare class AnalyticsService {
    private meterModel;
    private vehicleModel;
    constructor(meterModel: typeof MeterTelemetry, vehicleModel: typeof VehicleTelemetry);
    getPerformanceSummary(vehicleId: string): Promise<{
        vehicleId: string;
        timeframe: string;
        totalAcConsumed: number;
        totalDcDelivered: number;
        efficiencyRatio: number;
        avgBatteryTemp: number;
    }>;
}
