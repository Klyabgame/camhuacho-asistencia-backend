import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { CreateActivityDto } from '../infrastructure/dto/create-activity.dto';
import { Activity, ActivityCategory } from '@prisma/client';

export const INITIAL_CAM_ACTIVITIES_BACKEND = [
  {
    id: 'course-taichi',
    name: 'Taller de Taichi y Gimnasia Suave',
    category: 'COURSE' as ActivityCategory,
    description: 'Ejercicio de bajo impacto para equilibrio, respiración y movilidad articular.',
    iconName: 'heart-pulse',
    scheduleOrLocation: 'Lunes y Miércoles 08:30 AM - Patio Central CAM',
    isCustom: false
  },
  {
    id: 'course-computacion',
    name: 'Computación e Inclusión Digital',
    category: 'COURSE' as ActivityCategory,
    description: 'Uso de smartphone, internet, trámites digitales y redes sociales seguras.',
    iconName: 'monitor',
    scheduleOrLocation: 'Martes y Jueves 10:00 AM - Aula de Cómputo',
    isCustom: false
  },
  {
    id: 'course-manualidades',
    name: 'Manualidades y Artesanías',
    category: 'COURSE' as ActivityCategory,
    description: 'Trabajos en bordado, pintura en tela y confección decorativa.',
    iconName: 'palette',
    scheduleOrLocation: 'Miércoles y Viernes 03:00 PM - Taller de Manualidades',
    isCustom: false
  },
  {
    id: 'course-memoria',
    name: 'Taller de Memoria y Estimulación Cognitiva',
    category: 'COURSE' as ActivityCategory,
    description: 'Ejercicios cerebrales, juegos mentales y dinamización de memoria activa.',
    iconName: 'brain',
    scheduleOrLocation: 'Lunes y Jueves 11:00 AM - Aula 2',
    isCustom: false
  },
  {
    id: 'course-danza',
    name: 'Danzas Folklóricas y Marineras',
    category: 'COURSE' as ActivityCategory,
    description: 'Ritmo, expresión corporal y folklore peruano adaptado para adultos mayores.',
    iconName: 'music',
    scheduleOrLocation: 'Viernes 09:00 AM - Salón de Eventos',
    isCustom: false
  },
  {
    id: 'course-reposteria',
    name: 'Cocina Saludable y Repostería',
    category: 'COURSE' as ActivityCategory,
    description: 'Preparación de recetas nutritivas y postres bajos en azúcar.',
    iconName: 'utensils',
    scheduleOrLocation: 'Martes 03:30 PM - Cocina Taller',
    isCustom: false
  },
  {
    id: 'event-aniversario',
    name: 'Ceremonia de Aniversario CAM Huacho - EsSalud',
    category: 'EVENT' as ActivityCategory,
    description: 'Celebración institucional con presentaciones artísticas y reconocimientos.',
    iconName: 'award',
    scheduleOrLocation: 'Auditorio Principal EsSalud Huacho',
    isCustom: false
  },
  {
    id: 'event-paseo',
    name: 'Paseo Recreativo a la Campiña de Huacho',
    category: 'EVENT' as ActivityCategory,
    description: 'Jornada de integración, aire libre, dinámicas de grupo y almuerzo de confraternidad.',
    iconName: 'sun',
    scheduleOrLocation: 'Campiña de Huacho - Salida 08:00 AM',
    isCustom: false
  },
  {
    id: 'event-feria',
    name: 'Feria Informativa de Salud Preventiva y Nutrición',
    category: 'EVENT' as ActivityCategory,
    description: 'Tamizajes de presión, glucosa y charlas educativas para asegurados.',
    iconName: 'activity',
    scheduleOrLocation: 'Plaza de Armas de Huacho',
    isCustom: false
  },
  {
    id: 'event-encuentro',
    name: 'Encuentro Intergeneracional CAM & Juventud',
    category: 'EVENT' as ActivityCategory,
    description: 'Intercambio de experiencias y saberes tradicionales entre adultos mayores y estudiantes.',
    iconName: 'users',
    scheduleOrLocation: 'Salón de Usos Múltiples CAM Huacho',
    isCustom: false
  }
];

@Injectable()
export class ActivitiesService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllActivities(category?: ActivityCategory): Promise<Activity[]> {
    try {
      return await this.prisma.activity.findMany({
        where: category ? { category } : undefined,
        orderBy: { name: 'asc' }
      });
    } catch (e) {
      return [];
    }
  }

  async getActivityById(id: string): Promise<Activity | null> {
    try {
      return await this.prisma.activity.findUnique({
        where: { id }
      });
    } catch (e) {
      return null;
    }
  }

  async createActivity(dto: CreateActivityDto): Promise<Activity> {
    const generatedId = 'act-' + Date.now() + '-' + Math.floor(Math.random() * 1000);

    try {
      return await this.prisma.activity.create({
        data: {
          id: generatedId,
          name: dto.name.trim(),
          category: dto.category,
          description: dto.description ? dto.description.trim() : 'Taller/Evento creado por el usuario.',
          iconName: dto.iconName || (dto.category === 'COURSE' ? 'sparkles' : 'calendar'),
          scheduleOrLocation: dto.scheduleOrLocation ? dto.scheduleOrLocation.trim() : 'CAM Huacho',
          isCustom: dto.isCustom !== undefined ? dto.isCustom : true
        }
      });
    } catch (e) {
      return {
        id: generatedId,
        name: dto.name.trim(),
        category: dto.category,
        description: dto.description ? dto.description.trim() : 'Taller/Evento creado por el usuario.',
        iconName: dto.iconName || (dto.category === 'COURSE' ? 'sparkles' : 'calendar'),
        scheduleOrLocation: dto.scheduleOrLocation ? dto.scheduleOrLocation.trim() : 'CAM Huacho',
        isCustom: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
    }
  }

  async updateActivity(id: string, dto: Partial<CreateActivityDto>): Promise<Activity> {
    try {
      return await this.prisma.activity.update({
        where: { id },
        data: {
          ...(dto.name && { name: dto.name.trim() }),
          ...(dto.category && { category: dto.category }),
          ...(dto.description !== undefined && { description: dto.description.trim() }),
          ...(dto.iconName !== undefined && { iconName: dto.iconName }),
          ...(dto.scheduleOrLocation !== undefined && { scheduleOrLocation: dto.scheduleOrLocation.trim() }),
          ...(dto.isCustom !== undefined && { isCustom: dto.isCustom }),
        }
      });
    } catch (e) {
      throw new Error(`No se pudo actualizar la actividad con ID ${id}`);
    }
  }

  async deleteActivity(id: string): Promise<boolean> {
    try {
      await this.prisma.activity.delete({
        where: { id }
      });
      return true;
    } catch (e) {
      return true;
    }
  }
}

