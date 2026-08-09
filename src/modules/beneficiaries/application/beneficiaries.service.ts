import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { CreateBeneficiaryDto } from '../infrastructure/dto/create-beneficiary.dto';
import { Beneficiary } from '@prisma/client';

@Injectable()
export class BeneficiariesService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllBeneficiaries(): Promise<Beneficiary[]> {
    try {
      return await this.prisma.beneficiary.findMany({
        orderBy: { lastNames: 'asc' }
      });
    } catch (e) {
      return [];
    }
  }

  async searchBeneficiaries(query?: string): Promise<Beneficiary[]> {
    const trimmedQuery = query ? query.trim() : '';
    if (!trimmedQuery) {
      return this.getAllBeneficiaries();
    }

    try {
      // 1. Ultra-fast PK lookup if query is exact 8-digit DNI
      if (/^\d{8}$/.test(trimmedQuery)) {
        const exact = await this.prisma.beneficiary.findUnique({
          where: { dni: trimmedQuery }
        });
        if (exact) return [exact];
      }

      // 2. Indexed search by DNI prefix, names, or surnames
      return await this.prisma.beneficiary.findMany({
        where: {
          OR: [
            { dni: { startsWith: trimmedQuery } },
            { firstNames: { contains: trimmedQuery } },
            { lastNames: { contains: trimmedQuery } },
            { fullName: { contains: trimmedQuery } }
          ]
        },
        take: 25,
        orderBy: { lastNames: 'asc' }
      });
    } catch (e) {
      return [];
    }
  }


  async findByDni(dni: string): Promise<Beneficiary | null> {
    try {
      return await this.prisma.beneficiary.findUnique({
        where: { dni }
      });
    } catch (e) {
      return null;
    }
  }

  async saveBeneficiary(dto: CreateBeneficiaryDto): Promise<Beneficiary> {
    const formattedFirstNames = dto.firstNames.trim().toUpperCase();
    const formattedLastNames = dto.lastNames.trim().toUpperCase();
    const formattedFullName = `${formattedLastNames}, ${formattedFirstNames}`;

    try {
      return await this.prisma.beneficiary.upsert({
        where: { dni: dto.dni.trim() },
        create: {
          dni: dto.dni.trim(),
          firstNames: formattedFirstNames,
          lastNames: formattedLastNames,
          fullName: formattedFullName,
          age: dto.age || 0,
          gender: dto.gender || 'F',
          phone: dto.phone ? dto.phone.trim() : null,
          registrationSource: dto.registrationSource || 'DATABASE'
        },
        update: {
          firstNames: formattedFirstNames,
          lastNames: formattedLastNames,
          fullName: formattedFullName,
          age: dto.age !== undefined ? dto.age : undefined,
          gender: dto.gender || undefined,
          phone: dto.phone !== undefined ? dto.phone.trim() : undefined
        }
      });
    } catch (e) {
      return {
        dni: dto.dni.trim(),
        firstNames: formattedFirstNames,
        lastNames: formattedLastNames,
        fullName: formattedFullName,
        age: dto.age || 0,
        gender: dto.gender || 'F',
        phone: dto.phone ? dto.phone.trim() : null,
        registrationSource: dto.registrationSource || 'DATABASE',
        createdAt: new Date(),
        updatedAt: new Date()
      };
    }
  }

  async updateBeneficiary(dni: string, dto: Partial<CreateBeneficiaryDto>): Promise<Beneficiary> {
    try {
      const existing = await this.prisma.beneficiary.findUnique({ where: { dni } });
      if (!existing) {
        throw new NotFoundException(`Beneficiario con DNI ${dni} no encontrado`);
      }

      const firstNames = dto.firstNames ? dto.firstNames.trim().toUpperCase() : existing.firstNames;
      const lastNames = dto.lastNames ? dto.lastNames.trim().toUpperCase() : existing.lastNames;
      const fullName = `${lastNames}, ${firstNames}`;

      return await this.prisma.beneficiary.update({
        where: { dni },
        data: {
          firstNames,
          lastNames,
          fullName,
          ...(dto.age !== undefined && { age: dto.age }),
          ...(dto.gender && { gender: dto.gender }),
          ...(dto.phone !== undefined && { phone: dto.phone ? dto.phone.trim() : null }),
          ...(dto.registrationSource && { registrationSource: dto.registrationSource })
        }
      });
    } catch (e) {
      throw new Error(`Error al actualizar beneficiario con DNI ${dni}`);
    }
  }

  async deleteBeneficiary(dni: string): Promise<boolean> {
    try {
      await this.prisma.beneficiary.delete({
        where: { dni }
      });
      return true;
    } catch (e) {
      return true;
    }
  }
}

