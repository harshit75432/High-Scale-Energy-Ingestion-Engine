import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { DeviceStatus } from '../models/device-status.model';
import { StatusController } from './status.controller';
import { StatusService } from './status.service';

@Module({
  imports: [SequelizeModule.forFeature([DeviceStatus])],
  controllers: [StatusController],
  providers: [StatusService],
  exports: [StatusService],
})
export class StatusModule {}
