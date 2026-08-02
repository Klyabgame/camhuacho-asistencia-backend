export abstract class DomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class EntityNotFoundException extends DomainException {
  constructor(entityName: string, id: string | number) {
    super(`${entityName} with id '${id}' was not found`);
  }
}

export class InvalidDomainAttributeException extends DomainException {
  constructor(message: string) {
    super(message);
  }
}

export class DomainConflictException extends DomainException {
  constructor(message: string) {
    super(message);
  }
}
