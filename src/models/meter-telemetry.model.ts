import { Table, Column, Model, DataType, Index } from 'sequelize-typescript';

@Table({ tableName: 'meter_telemetry' })
export class MeterTelemetry extends Model {
  @Index
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  meterId: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  kwhConsumedAc: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  voltage: number;

  @Index
  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  timestamp: Date;
}
