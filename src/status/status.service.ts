import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { DeviceStatus } from '../models/device-status.model';

@Injectable()
export class StatusService {
  constructor(
    @InjectModel(DeviceStatus)
    private deviceStatusModel: typeof DeviceStatus,
  ) {}

  async getAllStatuses() {
    return this.deviceStatusModel.findAll({
      order: [['lastUpdatedAt', 'DESC']],
    });
  }

  async getStatusByDeviceId(deviceId: string) {
    return this.deviceStatusModel.findOne({
      where: { deviceId },
    });
  }
}
