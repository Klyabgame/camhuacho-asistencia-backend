import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ActivitiesService } from '../../application/activities.service';
import { CreateActivityDto } from '../dto/create-activity.dto';
import { UpdateActivityDto } from '../dto/update-activity.dto';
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

  @Get(':id')
  @ApiOperation({ summary: 'Obtener curso o evento por ID' })
  async getById(@Param('id') id: string) {
    const activity = await this.activitiesService.getActivityById(id);
    if (!activity) {
      throw new NotFoundException(`Actividad con ID ${id} no encontrada`);
    }
    return activity;
  }

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo curso o evento' })
  async create(@Body() createActivityDto: CreateActivityDto) {
    return this.activitiesService.createActivity(createActivityDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un curso o evento por ID' })
  async update(@Param('id') id: string, @Body() updateActivityDto: UpdateActivityDto) {
    return this.activitiesService.updateActivity(id, updateActivityDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un curso o evento por ID' })
  async delete(@Param('id') id: string) {
    return this.activitiesService.deleteActivity(id);
  }
}

