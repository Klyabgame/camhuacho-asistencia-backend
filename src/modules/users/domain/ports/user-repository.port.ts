import { UserEntity } from '../entities/user.entity';

export const USER_REPOSITORY_TOKEN = Symbol('UserRepositoryPort');

export interface UserRepositoryPort {
  save(user: UserEntity): Promise<UserEntity>;
  findById(id: string): Promise<UserEntity | null>;
  findByEmail(email: string): Promise<UserEntity | null>;
  findAll(): Promise<UserEntity[]>;
  delete(id: string): Promise<boolean>;
}
