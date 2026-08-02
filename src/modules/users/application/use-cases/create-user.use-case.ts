import { Inject, Injectable } from '@nestjs/common';
import { UserEntity } from '../../domain/entities/user.entity';
import { UserEmailAlreadyExistsException } from '../../domain/exceptions/user-not-found.exception';
import { USER_REPOSITORY_TOKEN, UserRepositoryPort } from '../../domain/ports/user-repository.port';
import { CreateUserDto } from '../dtos/create-user.dto';
import { UserResponseDto } from '../dtos/user-response.dto';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(dto: CreateUserDto): Promise<UserResponseDto> {
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new UserEmailAlreadyExistsException(dto.email);
    }

    const userEntity = new UserEntity({
      name: dto.name,
      email: dto.email,
      role: dto.role ?? 'USER',
      isActive: true,
    });

    const savedUser = await this.userRepository.save(userEntity);
    return UserResponseDto.fromEntity(savedUser);
  }
}
