import { Model } from 'sequelize-typescript';
export declare class MeterTelemetry extends Model {
    meterId: string;
    kwhConsumedAc: number;
    voltage: number;
    timestamp: Date;
}
