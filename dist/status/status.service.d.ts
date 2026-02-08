import { DeviceStatus } from '../models/device-status.model';
export declare class StatusService {
    private deviceStatusModel;
    constructor(deviceStatusModel: typeof DeviceStatus);
    getAllStatuses(): Promise<DeviceStatus[]>;
    getStatusByDeviceId(deviceId: string): Promise<DeviceStatus | null>;
}
