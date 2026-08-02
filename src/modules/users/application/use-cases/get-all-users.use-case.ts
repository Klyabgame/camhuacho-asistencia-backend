import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY_TOKEN, UserRepositoryPort } from '../../domain/ports/user-repository.port';
import { UserResponseDto } from '../dtos/user-response.dto';

@Injectable()
export class GetAllUsersUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.findAll();
    return users.map((user) => UserResponseDto.fromEntity(user));
  }
}
