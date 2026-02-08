"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const sequelize_2 = require("sequelize");
const meter_telemetry_model_1 = require("../models/meter-telemetry.model");
const vehicle_telemetry_model_1 = require("../models/vehicle-telemetry.model");
let AnalyticsService = class AnalyticsService {
    meterModel;
    vehicleModel;
    constructor(meterModel, vehicleModel) {
        this.meterModel = meterModel;
        this.vehicleModel = vehicleModel;
    }
    async getPerformanceSummary(vehicleId) {
        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const vehicleData = (await this.vehicleModel.findOne({
            where: {
                vehicleId,
                timestamp: { [sequelize_2.Op.gte]: twentyFourHoursAgo },
            },
            attributes: [
                [(0, sequelize_2.fn)('SUM', (0, sequelize_2.col)('kwhDeliveredDc')), 'totalDcDelivered'],
                [(0, sequelize_2.fn)('AVG', (0, sequelize_2.col)('batteryTemp')), 'avgBatteryTemp'],
            ],
            raw: true,
        }));
        const meterId = `${vehicleId}_meter`;
        const meterData = (await this.meterModel.findOne({
            where: {
                meterId,
                timestamp: { [sequelize_2.Op.gte]: twentyFourHoursAgo },
            },
            attributes: [[(0, sequelize_2.fn)('SUM', (0, sequelize_2.col)('kwhConsumedAc')), 'totalAcConsumed']],
            raw: true,
        }));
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
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(meter_telemetry_model_1.MeterTelemetry)),
    __param(1, (0, sequelize_1.InjectModel)(vehicle_telemetry_model_1.VehicleTelemetry)),
    __metadata("design:paramtypes", [Object, Object])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map