import { ApiProperty } from '@nestjs/swagger';
import { UserEntity } from '../../domain/entities/user.entity';

export class UserResponseDto {
  @ApiProperty({ example: 'usr_12345' })
  id: string;

  @ApiProperty({ example: 'Juan Pérez' })
  name: string;

  @ApiProperty({ example: 'juan.perez@example.com' })
  email: string;

  @ApiProperty({ example: 'USER', enum: ['ADMIN', 'USER'] })
  role: 'ADMIN' | 'USER';

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiProperty({ example: '2026-08-02T20:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-08-02T20:00:00.000Z' })
  updatedAt: Date;

  static fromEntity(entity: UserEntity): UserResponseDto {
    return {
      id: entity.id,
      name: entity.name,
      email: entity.email,
      role: entity.role,
      isActive: entity.isActive,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
