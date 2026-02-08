import { StatusService } from './status.service';
export declare class StatusController {
    private readonly statusService;
    constructor(statusService: StatusService);
    getAll(): Promise<import("../models/device-status.model").DeviceStatus[]>;
    getOne(deviceId: string): Promise<import("../models/device-status.model").DeviceStatus>;
}
