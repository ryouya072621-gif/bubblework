// デモ用ユーザーデータ（人の存在感を演出するため）

// アバター用カラーパレット
export const AVATAR_COLORS = [
  '#FF6B6B', // 赤系
  '#4ECDC4', // ティール
  '#45B7D1', // 水色
  '#96CEB4', // 緑
  '#FFEAA7', // 黄色
  '#DDA0DD', // プラム
  '#98D8C8', // ミント
  '#F7DC6F', // ゴールド
  '#BB8FCE', // ラベンダー
  '#85C1E9', // スカイブルー
  '#F8B500', // オレンジ
  '#2ECC71', // エメラルド
];

export interface UserPresence {
  id: string;
  name: string;
  departmentIndex: number;
  isOnline: boolean;
  lastActivityAt: Date;
  lastActivityType?: string;
  avatarColor: string;
}

// デモユーザーデータ（各部署のマネージャーに対応）
export const DEMO_USERS: UserPresence[] = [
  {
    id: 'user-1',
    name: '金田',
    departmentIndex: 0, // マーケティング課
    isOnline: true,
    lastActivityAt: new Date(Date.now() - 3 * 60 * 1000), // 3分前
    lastActivityType: 'submit',
    avatarColor: AVATAR_COLORS[0],
  },
  {
    id: 'user-2',
    name: '浅野',
    departmentIndex: 1, // デザイン課
    isOnline: true,
    lastActivityAt: new Date(Date.now() - 15 * 60 * 1000), // 15分前
    lastActivityType: 'start',
    avatarColor: AVATAR_COLORS[1],
  },
  {
    id: 'user-3',
    name: '齋藤',
    departmentIndex: 2, // CS課
    isOnline: false,
    lastActivityAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2時間前
    lastActivityType: 'request_review',
    avatarColor: AVATAR_COLORS[2],
  },
  {
    id: 'user-4',
    name: '松下大輔',
    departmentIndex: 3, // 事業分析課
    isOnline: true,
    lastActivityAt: new Date(Date.now() - 30 * 60 * 1000), // 30分前
    lastActivityType: 'revision',
    avatarColor: AVATAR_COLORS[3],
  },
  {
    id: 'user-5',
    name: '山下弘将',
    departmentIndex: 4, // 経営管理課
    isOnline: false,
    lastActivityAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1日前
    lastActivityType: 'approve',
    avatarColor: AVATAR_COLORS[4],
  },
  {
    id: 'user-6',
    name: '経理担当',
    departmentIndex: 5, // 経理課
    isOnline: true,
    lastActivityAt: new Date(Date.now() - 45 * 60 * 1000), // 45分前
    lastActivityType: 'approve',
    avatarColor: AVATAR_COLORS[5],
  },
  {
    id: 'user-7',
    name: '中村萌乃',
    departmentIndex: 6, // 人材開発課
    isOnline: true,
    lastActivityAt: new Date(Date.now() - 10 * 60 * 1000), // 10分前
    lastActivityType: 'submit',
    avatarColor: AVATAR_COLORS[6],
  },
  {
    id: 'user-8',
    name: '増渕恵子',
    departmentIndex: 7, // 東日本採用課
    isOnline: false,
    lastActivityAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3時間前
    lastActivityType: 'submit',
    avatarColor: AVATAR_COLORS[7],
  },
  {
    id: 'user-9',
    name: '西内',
    departmentIndex: 8, // 庶務課
    isOnline: true,
    lastActivityAt: new Date(Date.now() - 5 * 60 * 1000), // 5分前
    lastActivityType: 'accept',
    avatarColor: AVATAR_COLORS[8],
  },
  {
    id: 'user-10',
    name: '福田萌',
    departmentIndex: 9, // イベント運営課
    isOnline: false,
    lastActivityAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6時間前
    lastActivityType: 'submit',
    avatarColor: AVATAR_COLORS[9],
  },
  {
    id: 'user-11',
    name: '福田麻琴',
    departmentIndex: 10, // 託児ルーム運営課
    isOnline: true,
    lastActivityAt: new Date(Date.now() - 20 * 60 * 1000), // 20分前
    avatarColor: AVATAR_COLORS[10],
  },
  {
    id: 'user-12',
    name: '神谷',
    departmentIndex: 11, // 営業課
    isOnline: true,
    lastActivityAt: new Date(Date.now() - 8 * 60 * 1000), // 8分前
    lastActivityType: 'submit',
    avatarColor: AVATAR_COLORS[11],
  },
];

// 名前からイニシャルを取得（日本語は最初の1文字）
export const getInitials = (name: string): string => {
  // 括弧内の情報を除去
  const cleanName = name.replace(/[（(].*[）)]/g, '').replace(/※空席\//g, '').trim();
  return cleanName.charAt(0);
};

// 相対時間を取得
export const getRelativeTime = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 1) return '今';
  if (minutes < 60) return `${minutes}分前`;
  if (hours < 24) return `${hours}時間前`;
  return `${days}日前`;
};

// ユーザーIDからプレゼンス情報を取得
export const getUserById = (userId: string): UserPresence | undefined => {
  return DEMO_USERS.find(user => user.id === userId);
};

// 部署インデックスからマネージャーを取得
export const getManagerByDepartment = (departmentIndex: number): UserPresence | undefined => {
  return DEMO_USERS.find(user => user.departmentIndex === departmentIndex);
};

// オンライン状態をランダムに更新（デモ用）
export const randomizeOnlineStatus = (): UserPresence[] => {
  return DEMO_USERS.map(user => ({
    ...user,
    isOnline: Math.random() > 0.4, // 60%の確率でオンライン
  }));
};
