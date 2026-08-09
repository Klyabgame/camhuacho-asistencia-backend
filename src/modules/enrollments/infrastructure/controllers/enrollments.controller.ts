import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { EnrollmentsService } from '../../application/enrollments.service';
import { CreateEnrollmentDto } from '../dto/create-enrollment.dto';

@ApiTags('Enrollments (Asignación / Inscripción a Cursos y Eventos)')
@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Asignar / Inscribir un beneficiario a una actividad (Curso/Evento)' })
  async create(@Body() dto: CreateEnrollmentDto) {
    return this.enrollmentsService.enrollBeneficiary(dto);
  }

  @Get('activity/:activityId')
  @ApiOperation({ summary: 'Listar usuarios inscritos en una actividad específica' })
  async getByActivity(@Param('activityId') activityId: string) {
    return this.enrollmentsService.getEnrollmentsByActivity(activityId);
  }

  @Get('beneficiary/:dni')
  @ApiOperation({ summary: 'Listar cursos y eventos asignados a un beneficiario' })
  async getByBeneficiary(@Param('dni') dni: string) {
    return this.enrollmentsService.getEnrollmentsByBeneficiary(dni);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una inscripción por ID de inscripción' })
  async delete(@Param('id') id: string) {
    return this.enrollmentsService.removeEnrollment(id);
  }

  @Delete()
  @ApiOperation({ summary: 'Desasignar un beneficiario de una actividad por activityId y beneficiaryDni' })
  async deleteByPair(
    @Query('activityId') activityId: string,
    @Query('beneficiaryDni') beneficiaryDni: string
  ) {
    return this.enrollmentsService.removeEnrollmentByPair(activityId, beneficiaryDni);
  }
}
