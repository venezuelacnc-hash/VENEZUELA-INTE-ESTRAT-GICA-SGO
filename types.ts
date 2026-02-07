
export interface TreeNode {
  id: string;
  label: string;
  children: TreeNode[];
  source?: string;
  level: number;
}

export enum SensitivityLevel {
  PUBLIC = 'PUBLIC',
  INTERNAL = 'INTERNAL',
  CONFIDENTIAL = 'CONFIDENTIAL',
  SECRET = 'SECRET'
}

export enum ViewMode {
  EDITOR = 'EDITOR',
  DASHBOARD = 'DASHBOARD',
  AUDIT = 'AUDIT',
  MOBILE_PREVIEW = 'MOBILE_PREVIEW'
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  ip: string;
  details: string;
}

export interface Project {
  id: string;
  name: string;
  status: 'PENDING' | 'APPROVED' | 'SIGNED';
  sensitivity: SensitivityLevel;
  lastModified: string;
  content: string;
}
