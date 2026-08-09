import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { validateEnvironment } from './config/env.config';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { TransformInterceptor } from './common/interceptors/response.interceptor';
import { createGlobalValidationPipe } from './common/pipes/validation.pipe';
import { PrismaModule } from './common/prisma/prisma.module';
import { BeneficiariesModule } from './modules/beneficiaries/infrastructure/beneficiaries.module';
import { ActivitiesModule } from './modules/activities/infrastructure/activities.module';
import { AttendancesModule } from './modules/attendances/infrastructure/attendances.module';
import { EnrollmentsModule } from './modules/enrollments/infrastructure/enrollments.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnvironment,
    }),
    PrismaModule,
    BeneficiariesModule,
    ActivitiesModule,
    AttendancesModule,
    EnrollmentsModule,
  ],

  providers: [
    {
      provide: APP_PIPE,
      useValue: createGlobalValidationPipe(),
    },
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}
