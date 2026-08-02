import { Module } from '@nestjs/common';
import { BeneficiariesController } from './controllers/beneficiaries.controller';
import { BeneficiariesService } from '../application/beneficiaries.service';

@Module({
  controllers: [BeneficiariesController],
  providers: [BeneficiariesService],
  exports: [BeneficiariesService],
})
export class BeneficiariesModule {}
