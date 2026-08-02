import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Length, Max, Min } from 'class-validator';
import { Gender, RegistrationSource } from '@prisma/client';

export class CreateBeneficiaryDto {
  @ApiProperty({ description: 'DNI del beneficiario (8 dígitos)', example: '15420934' })
  @IsString()
  @IsNotEmpty()
  @Length(8, 8, { message: 'El DNI debe contener exactamente 8 dígitos.' })
  dni: string;

  @ApiProperty({ description: 'Nombres del beneficiario', example: 'ROSA MARIA' })
  @IsString()
  @IsNotEmpty()
  firstNames: string;

  @ApiProperty({ description: 'Apellidos del beneficiario', example: 'FLORES HUAMÁN' })
  @IsString()
  @IsNotEmpty()
  lastNames: string;

  @ApiPropertyOptional({ description: 'Edad del beneficiario', example: 68 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(120)
  age?: number;

  @ApiPropertyOptional({ description: 'Sexo/Género', enum: ['M', 'F'], example: 'F' })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @ApiPropertyOptional({ description: 'Teléfono / Celular', example: '984512344' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ description: 'Origen del registro', enum: ['DATABASE', 'LOCAL'], example: 'DATABASE' })
  @IsOptional()
  @IsEnum(RegistrationSource)
  registrationSource?: RegistrationSource;
}
