import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ActivitiesService } from '../../application/activities.service';
import { CreateActivityDto } from '../dto/create-activity.dto';
import { ActivityCategory } from '@prisma/client';

@ApiTags('Activities (Cursos y Eventos)')
@Controller('activities')
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener catálogo de cursos y eventos' })
  @ApiQuery({ name: 'category', enum: ['COURSE', 'EVENT'], required: false })
  async getAll(@Query('category') category?: ActivityCategory) {
    return this.activitiesService.getAllActivities(category);
  }

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo curso o evento personalizado' })
  async create(@Body() createActivityDto: CreateActivityDto) {
    return this.activitiesService.createActivity(createActivityDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una actividad personalizada' })
  async delete(@Param('id') id: string) {
    return this.activitiesService.deleteActivity(id);
  }
}
