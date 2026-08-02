import { Module } from '@nestjs/common';
import { AttendancesController } from './controllers/attendances.controller';
import { AttendancesService } from '../application/attendances.service';
import { BeneficiariesModule } from '../../beneficiaries/infrastructure/beneficiaries.module';

@Module({
  imports: [BeneficiariesModule],
  controllers: [AttendancesController],
  providers: [AttendancesService],
  exports: [AttendancesService],
})
export class AttendancesModule {}
