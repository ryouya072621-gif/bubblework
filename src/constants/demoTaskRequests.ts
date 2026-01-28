// デモ用タスク依頼データ（チェス型ワークフロー対応）

import type { DemoTaskRequest, TaskRequestStatus, WorkflowAction, CurrentTurn } from '../types';

// 12課間のサンプルタスク依頼
// インデックス: 0=マーケティング課, 1=デザイン課, 2=CS課, 3=事業分析課, 4=経営管理課, 5=経理課
//             6=人材開発課, 7=東日本採用課, 8=庶務課, 9=イベント運営課, 10=託児ルーム運営課, 11=営業課

// ★ 簡略化されたデモタスク依頼データ
export const DEMO_TASK_REQUESTS: DemoTaskRequest[] = [
  // マーケティング課 (0) → デザイン課 (1) - 作業中
  {
    id: 'req-1',
    title: '新規パンフレットデザイン',
    description: '新規患者向けパンフレットのデザイン依頼。A4サイズ、両面印刷、部数500部を予定。',
    fromDepartmentIndex: 0,
    toDepartmentIndex: 1,
    status: 'in_progress',
    currentTurn: 'assignee',
    priority: 'high',
    dueDate: new Date('2024-02-15'),
    history: [
      { action: 'create', by: 'requester', userId: 'user-1', userName: '金田', timestamp: new Date('2024-01-20 10:00') },
      { action: 'submit', by: 'requester', userId: 'user-1', userName: '金田', timestamp: new Date('2024-01-20 10:05') },
      { action: 'accept', by: 'assignee', userId: 'user-2', userName: '浅野', comment: '対応します。来週中に初稿をお見せします。', timestamp: new Date('2024-01-20 14:30') },
    ],
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-21'),
  },

  // 人材開発課 (6) → マーケティング課 (0) - 対応待ち
  {
    id: 'req-2',
    title: '採用ページ更新',
    description: '採用サイトの内容更新依頼。新しい福利厚生情報と社員インタビューを追加したい。',
    fromDepartmentIndex: 6,
    toDepartmentIndex: 0,
    status: 'pending',
    currentTurn: 'assignee',
    priority: 'high',
    dueDate: new Date('2024-02-01'),
    history: [
      { action: 'create', by: 'requester', userId: 'user-6', userName: '中村萌乃', timestamp: new Date('2024-01-25 11:00') },
      { action: 'submit', by: 'requester', userId: 'user-6', userName: '中村萌乃', timestamp: new Date('2024-01-25 11:05') },
    ],
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-01-25'),
  },

  // 営業課 (11) → CS課 (2) - 作業中（コメント付き）
  {
    id: 'req-3',
    title: '新規顧客引継ぎ',
    description: '新規契約顧客のCS課への引継ぎ。顧客情報と契約内容の共有。',
    fromDepartmentIndex: 11,
    toDepartmentIndex: 2,
    status: 'in_progress',
    currentTurn: 'assignee',
    priority: 'medium',
    history: [
      { action: 'create', by: 'requester', userId: 'user-11', userName: '神谷', timestamp: new Date('2024-01-22 09:00') },
      { action: 'submit', by: 'requester', userId: 'user-11', userName: '神谷', timestamp: new Date('2024-01-22 09:05') },
      { action: 'accept', by: 'assignee', userId: 'user-3', userName: '齋藤', comment: '引継ぎ対応します。', timestamp: new Date('2024-01-22 10:00') },
      { action: 'comment', by: 'assignee', userId: 'user-3', userName: '齋藤', comment: '引継ぎ資料を作成中です。明日完了予定。', timestamp: new Date('2024-01-24 16:00') },
    ],
    createdAt: new Date('2024-01-22'),
    updatedAt: new Date('2024-01-24'),
  },

  // 経営管理課 (4) → 経理課 (5) - 完了
  {
    id: 'req-4',
    title: '広告費用の経費処理',
    description: 'Google広告の経費処理依頼。1月分の広告費用を処理してください。',
    fromDepartmentIndex: 4,
    toDepartmentIndex: 5,
    status: 'completed',
    currentTurn: 'none',
    priority: 'low',
    history: [
      { action: 'create', by: 'requester', userId: 'user-4', userName: '山下弘将', timestamp: new Date('2024-01-15 10:00') },
      { action: 'submit', by: 'requester', userId: 'user-4', userName: '山下弘将', timestamp: new Date('2024-01-15 10:05') },
      { action: 'accept', by: 'assignee', userId: 'user-5', userName: '経理担当', comment: '対応します。', timestamp: new Date('2024-01-15 11:00') },
      { action: 'complete', by: 'assignee', userId: 'user-5', userName: '経理担当', comment: '処理完了しました。', timestamp: new Date('2024-01-16 10:00') },
    ],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-16'),
  },

  // 東日本採用課 (7) → 人材開発課 (6) - 作業中
  {
    id: 'req-5',
    title: '採用データ連携',
    description: '東日本エリア採用データの共有依頼。1月度の採用実績をまとめて報告。',
    fromDepartmentIndex: 7,
    toDepartmentIndex: 6,
    status: 'in_progress',
    currentTurn: 'assignee',
    priority: 'high',
    dueDate: new Date('2024-01-31'),
    history: [
      { action: 'create', by: 'requester', userId: 'user-7', userName: '増渕恵子', timestamp: new Date('2024-01-23 09:00') },
      { action: 'submit', by: 'requester', userId: 'user-7', userName: '増渕恵子', timestamp: new Date('2024-01-23 09:05') },
      { action: 'accept', by: 'assignee', userId: 'user-6', userName: '中村萌乃', comment: '確認して対応します。', timestamp: new Date('2024-01-23 10:00') },
    ],
    createdAt: new Date('2024-01-23'),
    updatedAt: new Date('2024-01-23'),
  },

  // イベント運営課 (9) → 庶務課 (8) - 対応待ち
  {
    id: 'req-6',
    title: 'イベント準備依頼',
    description: '社内イベント用備品の手配。椅子50脚、テーブル10台、プロジェクター1台。',
    fromDepartmentIndex: 9,
    toDepartmentIndex: 8,
    status: 'pending',
    currentTurn: 'assignee',
    priority: 'medium',
    dueDate: new Date('2024-02-10'),
    history: [
      { action: 'create', by: 'requester', userId: 'user-9', userName: '福田萌', timestamp: new Date('2024-01-26 15:00') },
      { action: 'submit', by: 'requester', userId: 'user-9', userName: '福田萌', timestamp: new Date('2024-01-26 15:05') },
    ],
    createdAt: new Date('2024-01-26'),
    updatedAt: new Date('2024-01-26'),
  },

  // デザイン課 (1) → マーケティング課 (0) - 作業中
  {
    id: 'req-7',
    title: 'デザイン確認依頼',
    description: '制作物の確認・フィードバック依頼。バナー3点のデザインレビューをお願いします。',
    fromDepartmentIndex: 1,
    toDepartmentIndex: 0,
    status: 'in_progress',
    currentTurn: 'assignee',
    priority: 'medium',
    history: [
      { action: 'create', by: 'requester', userId: 'user-2', userName: '浅野', timestamp: new Date('2024-01-24 10:00') },
      { action: 'submit', by: 'requester', userId: 'user-2', userName: '浅野', timestamp: new Date('2024-01-24 10:05') },
      { action: 'accept', by: 'assignee', userId: 'user-1', userName: '金田', comment: '確認します。', timestamp: new Date('2024-01-24 14:00') },
    ],
    createdAt: new Date('2024-01-24'),
    updatedAt: new Date('2024-01-24'),
  },

  // 事業分析課 (3) → マーケティング課 (0) - 作業中（コメント付き）
  {
    id: 'req-8',
    title: 'KPIダッシュボード更新',
    description: '月次KPIダッシュボードの更新依頼。新しい指標を追加したい。',
    fromDepartmentIndex: 3,
    toDepartmentIndex: 0,
    status: 'in_progress',
    currentTurn: 'assignee',
    priority: 'medium',
    history: [
      { action: 'create', by: 'requester', userId: 'user-3', userName: '松下大輔', timestamp: new Date('2024-01-18 10:00') },
      { action: 'submit', by: 'requester', userId: 'user-3', userName: '松下大輔', timestamp: new Date('2024-01-18 10:05') },
      { action: 'accept', by: 'assignee', userId: 'user-1', userName: '金田', comment: '対応します。', timestamp: new Date('2024-01-18 11:00') },
      { action: 'comment', by: 'requester', userId: 'user-3', userName: '松下大輔', comment: '一部指標の計算方法について相談があります。', timestamp: new Date('2024-01-21 10:00') },
    ],
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-21'),
  },
];

// ★ 簡略化されたステータスに応じた色
export const STATUS_COLORS: Record<TaskRequestStatus, string> = {
  draft: '#9E9E9E',       // グレー
  pending: '#FF9800',     // オレンジ（対応待ち）
  in_progress: '#03A9F4', // ライトブルー（作業中）
  completed: '#4CAF50',   // 緑（完了）
  rejected: '#F44336',    // 赤（却下）
};

// 優先度に応じた表示
export const PRIORITY_LABELS = {
  high: '高',
  medium: '中',
  low: '低',
} as const;

// ★ 簡略化されたアクションのラベル
export const ACTION_LABELS: Record<WorkflowAction['action'], string> = {
  create: '作成',
  submit: '依頼送信',
  accept: '対応開始',
  reject: '却下',
  complete: '完了',
  comment: 'コメント',
};

// ヘルパー関数: 自分（特定部署）の手番かどうかを判定
export const isMyTurn = (
  task: DemoTaskRequest,
  myDepartmentIndex: number
): boolean => {
  if (task.currentTurn === 'none') return false;
  if (task.currentTurn === 'requester') {
    return task.fromDepartmentIndex === myDepartmentIndex;
  }
  return task.toDepartmentIndex === myDepartmentIndex;
};

// ★ 簡略化されたアクション取得
export const getAvailableActions = (
  task: DemoTaskRequest,
  myDepartmentIndex: number
): WorkflowAction['action'][] => {
  if (!isMyTurn(task, myDepartmentIndex)) return [];

  const isRequester = task.fromDepartmentIndex === myDepartmentIndex;

  switch (task.status) {
    case 'draft':
      // 依頼者: 送信できる
      return isRequester ? ['submit'] : [];
    case 'pending':
      // 受信者: 承認（作業開始）または却下
      return !isRequester ? ['accept', 'reject'] : [];
    case 'in_progress':
      // 受信者: 完了できる
      return !isRequester ? ['complete'] : [];
    default:
      return [];
  }
};
