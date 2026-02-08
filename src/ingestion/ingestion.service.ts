import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { MeterTelemetry } from '../models/meter-telemetry.model';
import { VehicleTelemetry } from '../models/vehicle-telemetry.model';
import { DeviceStatus } from '../models/device-status.model';

@Injectable()
export class IngestionService {
  constructor(
    @InjectModel(MeterTelemetry)
    private meterModel: typeof MeterTelemetry,
    @InjectModel(VehicleTelemetry)
    private vehicleModel: typeof VehicleTelemetry,
    @InjectModel(DeviceStatus)
    private deviceStatusModel: typeof DeviceStatus,
  ) {}

  async ingestMeterStream(data: {
    meterId: string;
    kwhConsumedAc: number;
    voltage: number;
    timestamp: string;
  }) {
    const timestamp = new Date(data.timestamp);

    // Cold Store: Historical (INSERT)
    await this.meterModel.create({ ...data, timestamp });

    // Hot Store: Current Status (UPSERT)
    await this.deviceStatusModel.upsert({
      deviceId: data.meterId,
      deviceType: 'METER',
      lastReading: { voltage: data.voltage, kwhConsumedAc: data.kwhConsumedAc },
      lastUpdatedAt: timestamp,
    });
  }

  async ingestVehicleStream(data: {
    vehicleId: string;
    soc: number;
    kwhDeliveredDc: number;
    batteryTemp: number;
    timestamp: string;
  }) {
    const timestamp = new Date(data.timestamp);

    // Cold Store: Historical (INSERT)
    await this.vehicleModel.create({ ...data, timestamp });

    // Hot Store: Current Status (UPSERT)
    await this.deviceStatusModel.upsert({
      deviceId: data.vehicleId,
      deviceType: 'VEHICLE',
      lastReading: {
        soc: data.soc,
        batteryTemp: data.batteryTemp,
        kwhDeliveredDc: data.kwhDeliveredDc,
      },
      lastUpdatedAt: timestamp,
    });
  }
}
