import { Controller, Post, Body } from '@nestjs/common';
import { IngestionService } from './ingestion.service';

@Controller('v1/ingestion')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post('meter')
  async handleMeterStream(@Body() data: any) {
    await this.ingestionService.ingestMeterStream(data);
    return { status: 'success' };
  }

  @Post('vehicle')
  async handleVehicleStream(@Body() data: any) {
    await this.ingestionService.ingestVehicleStream(data);
    return { status: 'success' };
  }
}
