import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AttendancesService } from '../../application/attendances.service';
import { CreateAttendanceDto } from '../dto/create-attendance.dto';
import { ActivityCategory } from '@prisma/client';

@ApiTags('Attendances (Asistencias CAM Huacho)')
@Controller('attendances')
export class AttendancesController {
  constructor(private readonly attendancesService: AttendancesService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener todas las asistencias registradas' })
  @ApiQuery({ name: 'category', enum: ['COURSE', 'EVENT'], required: false })
  @ApiQuery({ name: 'activityName', required: false })
  async getAll(
    @Query('category') category?: ActivityCategory,
    @Query('activityName') activityName?: string
  ) {
    return this.attendancesService.getAllAttendances(category, activityName);
  }

  @Post()
  @ApiOperation({ summary: 'Registrar nueva asistencia de beneficiario' })
  async create(@Body() createAttendanceDto: CreateAttendanceDto) {
    return this.attendancesService.registerAttendance(createAttendanceDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar registro de asistencia por ID' })
  async delete(@Param('id') id: string) {
    return this.attendancesService.deleteAttendance(id);
  }
}
