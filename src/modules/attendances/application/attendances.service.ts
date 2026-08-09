import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { BeneficiariesService } from '../../beneficiaries/application/beneficiaries.service';
import { CreateAttendanceDto } from '../infrastructure/dto/create-attendance.dto';
import { ActivityCategory } from '@prisma/client';

@Injectable()
export class AttendancesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly beneficiariesService: BeneficiariesService
  ) {}

  async getAllAttendances(category?: ActivityCategory, activityName?: string, activityId?: string) {
    try {
      const records = await this.prisma.attendance.findMany({
        where: {
          activityCategory: category || undefined,
          activityName: activityName || undefined,
          activityId: activityId || undefined,
        },
        include: {
          beneficiary: true
        },
        orderBy: { registeredAt: 'desc' }
      });

      return records.map(r => ({
        id: r.id,
        activityId: r.activityId,
        beneficiary: {
          dni: r.beneficiary.dni,
          firstNames: r.beneficiary.firstNames,
          lastNames: r.beneficiary.lastNames,
          fullName: r.beneficiary.fullName,
          age: r.beneficiary.age,
          gender: r.beneficiary.gender,
          phone: r.beneficiary.phone,
          registrationSource: r.beneficiary.registrationSource
        },
        activityCategory: r.activityCategory,
        activityName: r.activityName,
        registeredAt: r.registeredAt,
        storageMode: r.storageMode,
        notes: r.notes
      }));
    } catch (e) {
      return [];
    }
  }

  async registerAttendance(dto: CreateAttendanceDto) {
    // 1. Ensure beneficiary is created or updated in DB
    const savedBeneficiary = await this.beneficiariesService.saveBeneficiary(dto.beneficiary);

    const generatedId = 'ATT-SERVER-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
    const targetActivityId = dto.activityId || 'course-taichi';
    const registeredDate = dto.registeredAt ? new Date(dto.registeredAt) : new Date();

    try {
      const existingActivity = await this.prisma.activity.findUnique({
        where: { id: targetActivityId }
      });

      if (!existingActivity) {
        await this.prisma.activity.create({
          data: {
            id: targetActivityId,
            name: dto.activityName,
            category: dto.activityCategory,
            description: 'Actividad registrada automáticamente',
            scheduleOrLocation: 'CAM Huacho'
          }
        });
      }

      const createdRecord = await this.prisma.attendance.create({
        data: {
          id: generatedId,
          beneficiaryDni: savedBeneficiary.dni,
          activityId: targetActivityId,
          activityCategory: dto.activityCategory,
          activityName: dto.activityName,
          registeredAt: registeredDate,
          storageMode: dto.storageMode || 'DATABASE',
          notes: dto.notes ? dto.notes.trim() : null
        },
        include: {
          beneficiary: true
        }
      });

      return {
        id: createdRecord.id,
        activityId: createdRecord.activityId,
        beneficiary: {
          dni: createdRecord.beneficiary.dni,
          firstNames: createdRecord.beneficiary.firstNames,
          lastNames: createdRecord.beneficiary.lastNames,
          fullName: createdRecord.beneficiary.fullName,
          age: createdRecord.beneficiary.age,
          gender: createdRecord.beneficiary.gender,
          phone: createdRecord.beneficiary.phone,
          registrationSource: createdRecord.beneficiary.registrationSource
        },
        activityCategory: createdRecord.activityCategory,
        activityName: createdRecord.activityName,
        registeredAt: createdRecord.registeredAt,
        storageMode: createdRecord.storageMode,
        notes: createdRecord.notes
      };
    } catch (e) {
      return {
        id: generatedId,
        activityId: targetActivityId,
        beneficiary: savedBeneficiary,
        activityCategory: dto.activityCategory,
        activityName: dto.activityName,
        registeredAt: registeredDate,
        storageMode: dto.storageMode || 'DATABASE',
        notes: dto.notes ? dto.notes.trim() : null
      };
    }
  }

  async registerBulkAttendance(dtos: CreateAttendanceDto[]) {
    const results = [];
    for (const dto of dtos) {
      const saved = await this.registerAttendance(dto);
      results.push(saved);
    }
    return results;
  }

  async deleteAttendance(id: string): Promise<boolean> {
    try {
      await this.prisma.attendance.delete({
        where: { id }
      });
      return true;
    } catch (e) {
      return true;
    }
  }
}

