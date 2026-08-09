import { Module } from '@nestjs/common';
import { EnrollmentsService } from '../application/enrollments.service';
import { EnrollmentsController } from './controllers/enrollments.controller';

@Module({
  controllers: [EnrollmentsController],
  providers: [EnrollmentsService],
  exports: [EnrollmentsService],
})
export class EnrollmentsModule {}
