import { Model } from 'sequelize-typescript';
export declare class DeviceStatus extends Model {
    deviceId: string;
    deviceType: string;
    lastReading: any;
    lastUpdatedAt: Date;
}
