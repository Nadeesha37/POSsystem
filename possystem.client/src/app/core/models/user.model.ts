export type Role = 'Admin' | 'Manager' | 'Cashier' | 'User';

export interface UserAccount {
  accountId: number;
  userName: string;
  userRoleId: number;
  UserRole:string;  
}

export interface LoginResponse {
  token: string;
  userAccount: UserAccount;
}

export interface AuthUser extends UserAccount {
  accountId: number;
  userName: string;
  userRoleId: number;
  UserRole:string;  
}

export interface MenuItem {
  label: string;
  icon: string;
  route?: string;
  collapsible?: boolean;
  children?: MenuItem[];
}

export const ACCESS = {
  users: ['Admin', 'Manager'] as Role[],
  reports: ['Admin', 'Manager'] as Role[],
  roles: ['Admin'] as Role[],
  locations: ['Admin'] as Role[]
};
