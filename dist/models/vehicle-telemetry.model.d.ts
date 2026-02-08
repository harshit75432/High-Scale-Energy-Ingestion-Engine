import { Model } from 'sequelize-typescript';
export declare class VehicleTelemetry extends Model {
    vehicleId: string;
    soc: number;
    kwhDeliveredDc: number;
    batteryTemp: number;
    timestamp: Date;
}
