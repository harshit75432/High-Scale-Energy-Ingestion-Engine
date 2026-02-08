import { Table, Column, Model, DataType, Index } from 'sequelize-typescript';

@Table({ tableName: 'vehicle_telemetry' })
export class VehicleTelemetry extends Model {
  @Index
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  vehicleId: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  soc: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  kwhDeliveredDc: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  batteryTemp: number;

  @Index
  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  timestamp: Date;
}
