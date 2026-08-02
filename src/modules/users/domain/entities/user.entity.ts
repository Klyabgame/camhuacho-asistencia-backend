import { BaseEntity } from '../../../../common/domain/entity.base';
import { InvalidDomainAttributeException } from '../../../../common/domain/domain-exception.base';

export interface UserProps {
  id?: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'USER';
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class UserEntity extends BaseEntity<string> {
  private _name: string;
  private _email: string;
  private _role: 'ADMIN' | 'USER';
  private _isActive: boolean;

  constructor(props: UserProps) {
    const id = props.id ?? UserEntity.generateId();
    super(id, props.createdAt, props.updatedAt);
    
    this.setName(props.name);
    this.setEmail(props.email);
    this._role = props.role ?? 'USER';
    this._isActive = props.isActive ?? true;
  }

  get name(): string {
    return this._name;
  }

  get email(): string {
    return this._email;
  }

  get role(): 'ADMIN' | 'USER' {
    return this._role;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  public setName(name: string): void {
    if (!name || name.trim().length < 2) {
      throw new InvalidDomainAttributeException('User name must be at least 2 characters long');
    }
    this._name = name.trim();
    this._updatedAt = new Date();
  }

  public setEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      throw new InvalidDomainAttributeException('User email format is invalid');
    }
    this._email = email.toLowerCase().trim();
    this._updatedAt = new Date();
  }

  public deactivate(): void {
    this._isActive = false;
    this._updatedAt = new Date();
  }

  public activate(): void {
    this._isActive = true;
    this._updatedAt = new Date();
  }

  private static generateId(): string {
    return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
  }
}
