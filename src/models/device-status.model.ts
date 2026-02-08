import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
} from 'sequelize-typescript';

@Table({ tableName: 'device_status' })
export class DeviceStatus extends Model {
  @PrimaryKey
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  deviceId: string; // Can be meterId or vehicleId

  @Column({
    type: DataType.ENUM('METER', 'VEHICLE'),
    allowNull: false,
  })
  deviceType: string;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
  })
  lastReading: any; // Stores current SoC, voltage, etc.

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  lastUpdatedAt: Date;
}
