import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { CreateEnrollmentDto } from '../infrastructure/dto/create-enrollment.dto';

@Injectable()
export class EnrollmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async enrollBeneficiary(dto: CreateEnrollmentDto) {
    const { activityId, beneficiaryDni } = dto;

    const activity = await this.prisma.activity.findUnique({
      where: { id: activityId },
    });
    if (!activity) {
      throw new NotFoundException(`La actividad con ID ${activityId} no existe.`);
    }

    const beneficiary = await this.prisma.beneficiary.findUnique({
      where: { dni: beneficiaryDni },
    });
    if (!beneficiary) {
      throw new NotFoundException(`El beneficiario con DNI ${beneficiaryDni} no existe.`);
    }

    const existing = await this.prisma.enrollment.findUnique({
      where: {
        activityId_beneficiaryDni: {
          activityId,
          beneficiaryDni,
        },
      },
    });

    if (existing) {
      throw new ConflictException(`El beneficiario ya se encuentra inscrito en esta actividad.`);
    }

    return this.prisma.enrollment.create({
      data: {
        activityId,
        beneficiaryDni,
        status: 'ACTIVE',
      },
      include: {
        activity: true,
        beneficiary: true,
      },
    });
  }

  async getEnrollmentsByActivity(activityId: string) {
    return this.prisma.enrollment.findMany({
      where: { activityId },
      include: {
        beneficiary: true,
      },
      orderBy: {
        beneficiary: {
          lastNames: 'asc',
        },
      },
    });
  }

  async getEnrollmentsByBeneficiary(beneficiaryDni: string) {
    return this.prisma.enrollment.findMany({
      where: { beneficiaryDni },
      include: {
        activity: true,
      },
      orderBy: {
        enrolledAt: 'desc',
      },
    });
  }

  async removeEnrollment(id: string) {
    const existing = await this.prisma.enrollment.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException(`Inscripción con ID ${id} no encontrada.`);
    }

    await this.prisma.enrollment.delete({
      where: { id },
    });
    return { success: true, message: 'Inscripción eliminada correctamente.' };
  }

  async removeEnrollmentByPair(activityId: string, beneficiaryDni: string) {
    const existing = await this.prisma.enrollment.findUnique({
      where: {
        activityId_beneficiaryDni: {
          activityId,
          beneficiaryDni,
        },
      },
    });
    if (!existing) {
      throw new NotFoundException(`Inscripción no encontrada para los parámetros indicados.`);
    }

    await this.prisma.enrollment.delete({
      where: { id: existing.id },
    });
    return { success: true, message: 'Inscripción eliminada correctamente.' };
  }
}
