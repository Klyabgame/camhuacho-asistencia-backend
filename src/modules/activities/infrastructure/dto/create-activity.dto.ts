import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ActivityCategory } from '@prisma/client';

export class CreateActivityDto {
  @ApiProperty({ description: 'Nombre del Taller o Evento', example: 'Taller de Pintura en Tela' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre de la actividad es requerido.' })
  name: string;

  @ApiProperty({ description: 'Categoría de la actividad', enum: ['COURSE', 'EVENT'], example: 'COURSE' })
  @IsEnum(ActivityCategory)
  category: ActivityCategory;

  @ApiPropertyOptional({ description: 'Descripción opcional', example: 'Taller práctico de arte y creatividad.' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Nombre del icono SVG', example: 'palette' })
  @IsOptional()
  @IsString()
  iconName?: string;

  @ApiPropertyOptional({ description: 'Horario o ubicación', example: 'Viernes 04:00 PM - Aula 3' })
  @IsOptional()
  @IsString()
  scheduleOrLocation?: string;

  @ApiPropertyOptional({ description: 'Indica si fue creado por el usuario', example: true })
  @IsOptional()
  @IsBoolean()
  isCustom?: boolean;
}
