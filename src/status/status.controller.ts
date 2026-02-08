import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { StatusService } from './status.service';

@Controller('v1/status')
export class StatusController {
  constructor(private readonly statusService: StatusService) {}

  @Get()
  async getAll() {
    return this.statusService.getAllStatuses();
  }

  @Get(':deviceId')
  async getOne(@Param('deviceId') deviceId: string) {
    const status = await this.statusService.getStatusByDeviceId(deviceId);
    if (!status) {
      throw new NotFoundException(`Device with ID ${deviceId} not found`);
    }
    return status;
  }
}
