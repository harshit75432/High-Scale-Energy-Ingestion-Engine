import { MeterTelemetry } from '../models/meter-telemetry.model';
import { VehicleTelemetry } from '../models/vehicle-telemetry.model';
import { DeviceStatus } from '../models/device-status.model';
export declare class IngestionService {
    private meterModel;
    private vehicleModel;
    private deviceStatusModel;
    constructor(meterModel: typeof MeterTelemetry, vehicleModel: typeof VehicleTelemetry, deviceStatusModel: typeof DeviceStatus);
    ingestMeterStream(data: {
        meterId: string;
        kwhConsumedAc: number;
        voltage: number;
        timestamp: string;
    }): Promise<void>;
    ingestVehicleStream(data: {
        vehicleId: string;
        soc: number;
        kwhDeliveredDc: number;
        batteryTemp: number;
        timestamp: string;
    }): Promise<void>;
}
