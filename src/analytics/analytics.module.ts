import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { MeterTelemetry } from '../models/meter-telemetry.model';
import { VehicleTelemetry } from '../models/vehicle-telemetry.model';

@Module({
  imports: [SequelizeModule.forFeature([MeterTelemetry, VehicleTelemetry])],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}
