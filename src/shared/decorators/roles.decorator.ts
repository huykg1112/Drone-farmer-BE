import { SetMetadata } from '@nestjs/common';

export enum UserRole {
  CUSTOMER = 'customer',
  DRONE_OWNER = 'drone_owner',
  TEAM_MEMBER = 'team_member',
  ADMIN = 'admin',
}

export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
