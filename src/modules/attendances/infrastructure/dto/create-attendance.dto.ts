import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsObject, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ActivityCategory, StoragePersistenceMode } from '@prisma/client';
import { CreateBeneficiaryDto } from '../../../beneficiaries/infrastructure/dto/create-beneficiary.dto';

export class CreateAttendanceDto {
  @ApiProperty({ description: 'Datos del beneficiario a registrar' })
  @IsObject()
  @ValidateNested()
  @Type(() => CreateBeneficiaryDto)
  beneficiary: CreateBeneficiaryDto;

  @ApiProperty({ description: 'Categoría de la actividad', enum: ['COURSE', 'EVENT'], example: 'COURSE' })
  @IsEnum(ActivityCategory)
  activityCategory: ActivityCategory;

  @ApiProperty({ description: 'Nombre de la actividad o taller', example: 'Taller de Taichi y Gimnasia Suave' })
  @IsString()
  @IsNotEmpty()
  activityName: string;

  @ApiPropertyOptional({ description: 'ID opcional de la actividad', example: 'course-taichi' })
  @IsOptional()
  @IsString()
  activityId?: string;

  @ApiPropertyOptional({ description: 'Modo de persistencia', enum: ['LOCAL', 'DATABASE'], example: 'DATABASE' })
  @IsOptional()
  @IsEnum(StoragePersistenceMode)
  storageMode?: StoragePersistenceMode;

  @ApiPropertyOptional({ description: 'Observaciones o comentarios adicionales', example: 'Asistió puntualmente.' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ description: 'Fecha opcional del registro de asistencia (ISO 8601)', example: '2026-08-03T10:00:00.000Z' })
  @IsOptional()
  @IsString()
  registeredAt?: string;
}

