import { Timestamp } from 'firebase/firestore';

// ユーザー
export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  departmentId: string;
  role: 'admin' | 'manager' | 'member';
  createdAt: Timestamp;
  updatedAt: Timestamp;
  lastLoginAt: Timestamp;
}

// 部署
export interface Department {
  id: string;
  name: string;
  shortName: string;
  type: 'division' | 'department' | 'section';
  parentId: string | null;
  managerId: string;
  managerName: string;
  category: DepartmentCategory;
  color: string;
  position: Position3D;
  size: number;
  description?: string;
  memberCount: number;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type DepartmentCategory =
  | 'marketing'
  | 'accounting'
  | 'corporate'
  | 'sales';

// 3D位置
export interface Position3D {
  x: number;
  y: number;
  z: number;
}

// 業務（部署内タスク）
export interface Task {
  id: string;
  name: string;
  description?: string;
  category: 'routine' | 'project' | 'support' | 'management';
  priority: Priority;
  status: 'active' | 'completed' | 'pending';
  tags: string[];
  assignedUserIds: string[];
  relatedProjectIds: string[];
  displayPosition: {
    angle: number;
    distance: number;
  };
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type Priority = 'high' | 'medium' | 'low';

// 部署間タスク依頼
export interface TaskRequest {
  id: string;
  title: string;
  description: string;
  fromDepartmentId: string;
  toDepartmentId: string;
  requestedBy: string;
  requestedByName: string;
  assignedTo?: string;
  assignedToName?: string;
  status: TaskRequestStatus;
  priority: Priority;
  dueDate?: Timestamp;
  comments: TaskRequestComment[];
  visibleTo: [string, string];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ★ 簡略化されたステータス（8→5種類）
export type TaskRequestStatus =
  | 'draft'        // 下書き
  | 'pending'      // 対応待ち（受信者が承認/却下を選択）
  | 'in_progress'  // 作業中（受信者が作業中）
  | 'completed'    // 完了
  | 'rejected';    // 却下

// ★ 簡略化されたワークフローアクション
export interface WorkflowAction {
  action: 'create' | 'submit' | 'accept' | 'reject' | 'complete' | 'comment';
  by: 'requester' | 'assignee';
  userId: string;
  userName: string;
  comment?: string;
  timestamp: Date;
}

// 現在の手番
export type CurrentTurn = 'requester' | 'assignee' | 'none';

export interface TaskRequestComment {
  userId: string;
  userName: string;
  message: string;
  timestamp: Timestamp;
}

// 部署間連携
export interface Connection {
  id: string;
  departmentIds: [string, string];
  type: 'collaboration' | 'project' | 'reporting' | 'support';
  strength: number;
  projectIds: string[];
  description?: string;
  visualization: {
    color?: string;
    animated: boolean;
    particleEffect: boolean;
  };
  isActive: boolean;
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// プロジェクト
export interface Project {
  id: string;
  name: string;
  description?: string;
  status: 'planning' | 'active' | 'completed' | 'archived';
  departmentIds: string[];
  leadDepartmentId: string;
  leadUserId: string;
  startDate: Timestamp;
  endDate?: Timestamp;
  color: string;
  milestones: Milestone[];
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Milestone {
  name: string;
  dueDate: Timestamp;
  completed: boolean;
}

// 活動ログ
export interface ActivityLog {
  id: string;
  type: ActivityType;
  actorId: string;
  actorName: string;
  targetType: 'department' | 'task' | 'connection' | 'project' | 'taskRequest';
  targetId: string;
  targetName: string;
  details?: Record<string, unknown>;
  timestamp: Timestamp;
}

export type ActivityType =
  | 'department_created'
  | 'task_added'
  | 'connection_created'
  | 'project_started'
  | 'member_joined'
  | 'data_updated'
  | 'task_request_created'
  | 'task_request_updated';

// ビジュアライゼーション用
export interface BubbleData {
  department: Department;
  tasks: Task[];
  connections: Connection[];
  incomingRequests: TaskRequest[];
  outgoingRequests: TaskRequest[];
}

export interface FilterOptions {
  categories: DepartmentCategory[];
  showConnections: boolean;
  showTasks: boolean;
  showProjects: boolean;
  projectId?: string;
}

// ★ チェス型タスク依頼システム用の型

// デモ用タスク依頼（Firestore無しで動作）
export interface DemoTaskRequest {
  id: string;
  title: string;
  description: string;
  fromDepartmentIndex: number;
  toDepartmentIndex: number;
  status: TaskRequestStatus;
  currentTurn: CurrentTurn;
  priority: Priority;
  dueDate?: Date;
  history: WorkflowAction[];
  projectId?: string;
  templateId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// タスクテンプレート
export interface TaskTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  defaultTitle: string;
  defaultDescription: string;
  suggestedDepartmentIndex?: number;
  usageCount: number;
}

// プロジェクト（デモ用）
export interface DemoProject {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on_hold';
  ownerDepartmentIndex: number;
  participantDepartments: number[];
  taskIds: string[];
  startDate: Date;
  dueDate?: Date;
}

// タスクボードのカラム定義
export type TaskBoardColumn = 'your_turn' | 'waiting' | 'completed';

// ★ 簡略化されたステータスラベル
export const STATUS_LABELS: Record<TaskRequestStatus, string> = {
  draft: '下書き',
  pending: '対応待ち',
  in_progress: '作業中',
  completed: '完了',
  rejected: '却下',
};
