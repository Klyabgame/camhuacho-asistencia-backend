import { Module } from '@nestjs/common';
import { CreateUserUseCase } from '../application/use-cases/create-user.use-case';
import { GetAllUsersUseCase } from '../application/use-cases/get-all-users.use-case';
import { GetUserByIdUseCase } from '../application/use-cases/get-user-by-id.use-case';
import { USER_REPOSITORY_TOKEN } from '../domain/ports/user-repository.port';
import { UserController } from './controllers/user.controller';
import { InMemoryUserRepository } from './persistence/in-memory-user.repository';

@Module({
  controllers: [UserController],
  providers: [
    // Use Cases
    CreateUserUseCase,
    GetUserByIdUseCase,
    GetAllUsersUseCase,
    // Port to Adapter DI binding
    {
      provide: USER_REPOSITORY_TOKEN,
      useClass: InMemoryUserRepository,
    },
  ],
  exports: [CreateUserUseCase, GetUserByIdUseCase, GetAllUsersUseCase],
})
export class UsersModule {}
