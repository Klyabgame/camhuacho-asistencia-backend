import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { BeneficiariesService } from '../../application/beneficiaries.service';
import { CreateBeneficiaryDto } from '../dto/create-beneficiary.dto';
import { UpdateBeneficiaryDto } from '../dto/update-beneficiary.dto';
import { SearchBeneficiaryDto } from '../dto/search-beneficiary.dto';

@ApiTags('Beneficiaries (Padrón CAM Huacho)')
@Controller('beneficiaries')
export class BeneficiariesController {
  constructor(private readonly beneficiariesService: BeneficiariesService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener padrón completo de beneficiarios' })
  async getAll() {
    return this.beneficiariesService.getAllBeneficiaries();
  }

  @Get('search')
  @ApiOperation({ summary: 'Búsqueda en tiempo real de beneficiarios por DNI, Nombres o Apellidos' })
  async search(@Query() searchDto: SearchBeneficiaryDto) {
    return this.beneficiariesService.searchBeneficiaries(searchDto.query);
  }

  @Get(':dni')
  @ApiOperation({ summary: 'Obtener beneficiario por número de DNI' })
  async findByDni(@Param('dni') dni: string) {
    const beneficiary = await this.beneficiariesService.findByDni(dni);
    if (!beneficiary) {
      throw new NotFoundException(`Beneficiario con DNI ${dni} no encontrado`);
    }
    return beneficiary;
  }

  @Post()
  @ApiOperation({ summary: 'Registrar o actualizar datos de un beneficiario' })
  async save(@Body() createBeneficiaryDto: CreateBeneficiaryDto) {
    return this.beneficiariesService.saveBeneficiary(createBeneficiaryDto);
  }

  @Put(':dni')
  @ApiOperation({ summary: 'Actualizar beneficiario por DNI' })
  async update(@Param('dni') dni: string, @Body() updateBeneficiaryDto: UpdateBeneficiaryDto) {
    return this.beneficiariesService.updateBeneficiary(dni, updateBeneficiaryDto);
  }

  @Delete(':dni')
  @ApiOperation({ summary: 'Eliminar beneficiario por DNI' })
  async delete(@Param('dni') dni: string) {
    return this.beneficiariesService.deleteBeneficiary(dni);
  }
}

