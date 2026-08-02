import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { BeneficiariesService } from '../../application/beneficiaries.service';
import { CreateBeneficiaryDto } from '../dto/create-beneficiary.dto';
import { SearchBeneficiaryDto } from '../dto/search-beneficiary.dto';

@ApiTags('Beneficiaries (Padrón CAM Huacho)')
@Controller('beneficiaries')
export class BeneficiariesController {
  constructor(private readonly beneficiariesService: BeneficiariesService) {}

  @Get('search')
  @ApiOperation({ summary: 'Búsqueda en tiempo real de beneficiarios por DNI, Nombres o Apellidos' })
  async search(@Query() searchDto: SearchBeneficiaryDto) {
    return this.beneficiariesService.searchBeneficiaries(searchDto.query);
  }

  @Get(':dni')
  @ApiOperation({ summary: 'Obtener beneficiario por número de DNI' })
  async findByDni(@Param('dni') dni: string) {
    return this.beneficiariesService.findByDni(dni);
  }

  @Post()
  @ApiOperation({ summary: 'Registrar o actualizar datos de un beneficiario' })
  async save(@Body() createBeneficiaryDto: CreateBeneficiaryDto) {
    return this.beneficiariesService.saveBeneficiary(createBeneficiaryDto);
  }
}
