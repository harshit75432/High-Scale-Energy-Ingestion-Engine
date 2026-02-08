import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';
import { MeterTelemetry } from '../models/meter-telemetry.model';
import { VehicleTelemetry } from '../models/vehicle-telemetry.model';
import { DeviceStatus } from '../models/device-status.model';

@Module({
  imports: [
    SequelizeModule.forFeature([
      MeterTelemetry,
      VehicleTelemetry,
      DeviceStatus,
    ]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
  exports: [IngestionService],
})
export class IngestionModule {}
