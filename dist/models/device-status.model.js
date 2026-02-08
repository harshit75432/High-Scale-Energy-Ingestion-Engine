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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeviceStatus = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
let DeviceStatus = class DeviceStatus extends sequelize_typescript_1.Model {
    deviceId;
    deviceType;
    lastReading;
    lastUpdatedAt;
};
exports.DeviceStatus = DeviceStatus;
__decorate([
    sequelize_typescript_1.PrimaryKey,
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.STRING,
        allowNull: false,
    }),
    __metadata("design:type", String)
], DeviceStatus.prototype, "deviceId", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.ENUM('METER', 'VEHICLE'),
        allowNull: false,
    }),
    __metadata("design:type", String)
], DeviceStatus.prototype, "deviceType", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.JSONB,
        allowNull: false,
    }),
    __metadata("design:type", Object)
], DeviceStatus.prototype, "lastReading", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.DATE,
        allowNull: false,
    }),
    __metadata("design:type", Date)
], DeviceStatus.prototype, "lastUpdatedAt", void 0);
exports.DeviceStatus = DeviceStatus = __decorate([
    (0, sequelize_typescript_1.Table)({ tableName: 'device_status' })
], DeviceStatus);
//# sourceMappingURL=device-status.model.js.map