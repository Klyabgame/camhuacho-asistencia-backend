import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateEnrollmentDto {
  @ApiProperty({ description: 'ID de la Actividad (Curso o Evento)', example: 'course-taichi' })
  @IsString()
  @IsNotEmpty({ message: 'El ID de la actividad es obligatorio.' })
  activityId: string;

  @ApiProperty({ description: 'DNI del Beneficiario', example: '15420188' })
  @IsString()
  @IsNotEmpty({ message: 'El DNI del beneficiario es obligatorio.' })
  @Length(8, 8, { message: 'El DNI debe tener 8 dígitos.' })
  beneficiaryDni: string;
}
