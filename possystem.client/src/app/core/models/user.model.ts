export type Role = 'Admin' | 'Manager' | 'Cashier' | 'User';

export interface UserAccount {
  accountId: number;
  userName: string;
  userRoleId: number;  
  authorizedFeatureIds: number[];
}

export interface LoginResponse {
  token: string;
  userAccount: UserAccount;
}

export interface AuthUser extends UserAccount {
  accountId: number;
  userName: string;
  userRoleId: number;  
  authorizedFeatureIds: number[];
}

export const ACCESS = {
  users: ['Admin', 'Manager'] as Role[],
  reports: ['Admin', 'Manager'] as Role[],
  roles: ['Admin'] as Role[],
  locations: ['Admin'] as Role[]
};
