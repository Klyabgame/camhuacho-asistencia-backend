import { EntityNotFoundException, DomainConflictException } from '../../../../common/domain/domain-exception.base';

export class UserNotFoundException extends EntityNotFoundException {
  constructor(id: string) {
    super('User', id);
  }
}

export class UserEmailAlreadyExistsException extends DomainConflictException {
  constructor(email: string) {
    super(`User with email '${email}' already exists`);
  }
}
