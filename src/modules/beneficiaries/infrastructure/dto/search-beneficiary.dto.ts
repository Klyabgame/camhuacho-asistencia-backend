import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class SearchBeneficiaryDto {
  @ApiPropertyOptional({ description: 'Texto de búsqueda (DNI, Nombres o Apellidos)', example: 'Flores' })
  @IsOptional()
  @IsString()
  query?: string;
}
