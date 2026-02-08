import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op, fn, col } from 'sequelize';
import { MeterTelemetry } from '../models/meter-telemetry.model';
import { VehicleTelemetry } from '../models/vehicle-telemetry.model';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectModel(MeterTelemetry)
    private meterModel: typeof MeterTelemetry,
    @InjectModel(VehicleTelemetry)
    private vehicleModel: typeof VehicleTelemetry,
  ) {}

  async getPerformanceSummary(vehicleId: string) {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const vehicleData = (await this.vehicleModel.findOne({
      where: {
        vehicleId,
        timestamp: { [Op.gte]: twentyFourHoursAgo },
      },
      attributes: [
        [fn('SUM', col('kwhDeliveredDc')), 'totalDcDelivered'],
        [fn('AVG', col('batteryTemp')), 'avgBatteryTemp'],
      ],
      raw: true,
    })) as any;

    const meterId = `${vehicleId}_meter`;

    const meterData = (await this.meterModel.findOne({
      where: {
        meterId,
        timestamp: { [Op.gte]: twentyFourHoursAgo },
      },
      attributes: [[fn('SUM', col('kwhConsumedAc')), 'totalAcConsumed']],
      raw: true,
    })) as any;

    const acConsumed = parseFloat(meterData?.totalAcConsumed || '0');
    const dcDelivered = parseFloat(vehicleData?.totalDcDelivered || '0');
    const efficiency = acConsumed > 0 ? dcDelivered / acConsumed : 0;

    return {
      vehicleId,
      timeframe: '24h',
      totalAcConsumed: acConsumed,
      totalDcDelivered: dcDelivered,
      efficiencyRatio: efficiency,
      avgBatteryTemp: parseFloat(vehicleData?.avgBatteryTemp || '0'),
    };
  }
}
