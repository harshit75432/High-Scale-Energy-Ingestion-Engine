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
exports.IngestionService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const meter_telemetry_model_1 = require("../models/meter-telemetry.model");
const vehicle_telemetry_model_1 = require("../models/vehicle-telemetry.model");
const device_status_model_1 = require("../models/device-status.model");
let IngestionService = class IngestionService {
    meterModel;
    vehicleModel;
    deviceStatusModel;
    constructor(meterModel, vehicleModel, deviceStatusModel) {
        this.meterModel = meterModel;
        this.vehicleModel = vehicleModel;
        this.deviceStatusModel = deviceStatusModel;
    }
    async ingestMeterStream(data) {
        const timestamp = new Date(data.timestamp);
        await this.meterModel.create({ ...data, timestamp });
        await this.deviceStatusModel.upsert({
            deviceId: data.meterId,
            deviceType: 'METER',
            lastReading: { voltage: data.voltage, kwhConsumedAc: data.kwhConsumedAc },
            lastUpdatedAt: timestamp,
        });
    }
    async ingestVehicleStream(data) {
        const timestamp = new Date(data.timestamp);
        await this.vehicleModel.create({ ...data, timestamp });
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
};
exports.IngestionService = IngestionService;
exports.IngestionService = IngestionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(meter_telemetry_model_1.MeterTelemetry)),
    __param(1, (0, sequelize_1.InjectModel)(vehicle_telemetry_model_1.VehicleTelemetry)),
    __param(2, (0, sequelize_1.InjectModel)(device_status_model_1.DeviceStatus)),
    __metadata("design:paramtypes", [Object, Object, Object])
], IngestionService);
//# sourceMappingURL=ingestion.service.js.map