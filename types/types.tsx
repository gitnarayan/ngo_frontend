export type UserRole = "admin" | "manager" | "hr" | "finance" | "employee";

export interface User {
  role: UserRole,
  _id: string,
  adminName: string,
  email: string,
  password: string,
  active: true,
  createdAt: string,
  updatedAt: string,
  __v: number;
}

export interface AttendanceRecord {
  userId: string;
  date: string;
  checkInTime: string | null;
  checkOutTime: string | null;
}

export interface SidebarProps {
  role: UserRole;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void
}

export interface Users {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  image?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface Role {
  email: string;
  password: string;
  name: string;
  svitechId: string;
  role: string;
}

