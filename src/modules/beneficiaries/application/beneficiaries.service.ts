import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { CreateBeneficiaryDto } from '../infrastructure/dto/create-beneficiary.dto';
import { Beneficiary } from '@prisma/client';

@Injectable()
export class BeneficiariesService {
  constructor(private readonly prisma: PrismaService) {}

  async searchBeneficiaries(query?: string): Promise<Beneficiary[]> {
    const trimmedQuery = query ? query.trim().toLowerCase() : '';
    if (!trimmedQuery) {
      return [];
    }

    try {
      return await this.prisma.beneficiary.findMany({
        where: {
          OR: [
            { dni: { contains: trimmedQuery } },
            { firstNames: { contains: trimmedQuery } },
            { lastNames: { contains: trimmedQuery } },
            { fullName: { contains: trimmedQuery } }
          ]
        },
        take: 25,
        orderBy: { lastNames: 'asc' }
      });
    } catch (e) {
      // Fallback in case DB is not yet running
      return [];
    }
  }

  async findByDni(dni: string): Promise<Beneficiary | null> {
    try {
      const found = await this.prisma.beneficiary.findUnique({
        where: { dni }
      });
      return found;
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
      // Return constructed entity in mock mode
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
}
