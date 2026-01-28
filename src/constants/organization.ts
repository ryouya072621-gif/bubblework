import type { DepartmentCategory, Position3D } from '../types';

// 課のデータ
export interface InitialDepartment {
  name: string;
  shortName: string;
  managerName: string;
  category: DepartmentCategory;
  color: string;
  position: Position3D;
  size: number;
  description: string;
  sections?: Section[]; // 配下の衛星（営業課のみ）
  responsibilities: string[]; // 業務内容リスト
  requestableServices: string[]; // 依頼可能タスク
}

// 衛星のデータ
export interface Section {
  name: string;
  manager?: string;
}

// 円形配置の計算（12課を均等に配置）
const radius = 7; // 円の半径
const getPosition = (index: number, total: number): Position3D => {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2; // 上から時計回り
  return {
    x: Math.cos(angle) * radius,
    y: 0,
    z: Math.sin(angle) * radius,
  };
};

// 12課のデータ
export const INITIAL_DEPARTMENTS: InitialDepartment[] = [
  // ===== 広報マーケ系（6課）=====
  {
    name: 'マーケティング課',
    shortName: 'マーケティング課',
    managerName: '※空席/金田',
    category: 'marketing',
    color: '#FF8A65',
    position: getPosition(0, 12),
    size: 1.0,
    description: 'マーケティング戦略・施策の企画実行',
    responsibilities: [
      '広告運用・管理',
      '販促企画・キャンペーン',
      'Web・SNSマーケティング',
      '市場調査・分析',
    ],
    requestableServices: [
      '広告出稿依頼',
      '販促物・チラシ作成',
      'SNS投稿・運用',
      'キャンペーン企画',
    ],
  },
  {
    name: 'デザイン課',
    shortName: 'デザイン課',
    managerName: '※空席/浅野',
    category: 'marketing',
    color: '#FF7043',
    position: getPosition(1, 12),
    size: 1.0,
    description: 'デザイン制作・ブランディング',
    responsibilities: [
      '制作物デザイン',
      'ブランドガイドライン管理',
      'Webデザイン',
      '印刷物・パンフレット制作',
    ],
    requestableServices: [
      'パンフレット・チラシデザイン',
      'ロゴ・バナー作成',
      'Webページデザイン',
      '名刺・封筒デザイン',
    ],
  },
  {
    name: 'CS課',
    shortName: 'CS課',
    managerName: '※空席/齋藤',
    category: 'marketing',
    color: '#FFAB91',
    position: getPosition(2, 12),
    size: 1.0,
    description: 'カスタマーサポート・顧客対応',
    responsibilities: [
      '顧客問い合わせ対応',
      'クレーム処理',
      '顧客満足度調査',
      'FAQ・マニュアル整備',
    ],
    requestableServices: [
      '顧客対応代行',
      '顧客調査・ヒアリング',
      'FAQ・マニュアル作成',
      'アンケート実施',
    ],
  },
  {
    name: '事業分析課',
    shortName: '事業分析課',
    managerName: '松下大輔',
    category: 'marketing',
    color: '#FF5722',
    position: getPosition(3, 12),
    size: 1.0,
    description: '事業データ分析・レポーティング',
    responsibilities: [
      'データ収集・分析',
      'KPIレポート作成',
      '業績予測・シミュレーション',
      '競合分析',
    ],
    requestableServices: [
      'データ分析レポート',
      'KPIダッシュボード作成',
      '業績予測',
      '市場調査レポート',
    ],
  },
  {
    name: '経営管理課',
    shortName: '経営管理課',
    managerName: '山下弘将',
    category: 'marketing',
    color: '#E64A19',
    position: getPosition(4, 12),
    size: 1.0,
    description: '経営企画・管理業務',
    responsibilities: [
      '経営計画策定',
      '予算管理',
      '組織運営サポート',
      '社内規程整備',
    ],
    requestableServices: [
      '予算申請・承認',
      '計画書レビュー',
      '組織変更相談',
      '規程確認・改定',
    ],
  },
  {
    name: '経理課',
    shortName: '経理課',
    managerName: '※空席',
    category: 'accounting',
    color: '#BA68C8',
    position: getPosition(5, 12),
    size: 1.0,
    description: '経理・会計業務',
    responsibilities: [
      '経費精算処理',
      '請求書発行・管理',
      '月次・年次決算',
      '税務対応',
    ],
    requestableServices: [
      '経費精算申請',
      '請求書発行',
      '支払処理',
      '予算確認',
    ],
  },

  // ===== コーポレート系（5課）=====
  {
    name: '人材開発課（採用・育成・事務評価）',
    shortName: '人材開発課',
    managerName: '中村萌乃（兼）',
    category: 'corporate',
    color: '#4DB6AC',
    position: getPosition(6, 12),
    size: 1.0,
    description: '採用・育成・事務評価',
    responsibilities: [
      '採用計画・実施',
      '社員研修・育成',
      '人事評価運営',
      '労務管理',
    ],
    requestableServices: [
      '採用依頼・人員要請',
      '研修企画・実施',
      '評価制度相談',
      '労務相談',
    ],
  },
  {
    name: '東日本採用課',
    shortName: '東日本採用課',
    managerName: '増渕恵子(兼)',
    category: 'corporate',
    color: '#26A69A',
    position: getPosition(7, 12),
    size: 1.0,
    description: '東日本エリアの採用業務',
    responsibilities: [
      '東日本エリア採用',
      '求人媒体管理',
      '面接調整・実施',
      '採用データ管理',
    ],
    requestableServices: [
      '東日本エリア採用依頼',
      '求人掲載',
      '面接日程調整',
      '採用進捗報告',
    ],
  },
  {
    name: '庶務課',
    shortName: '庶務課',
    managerName: '西内',
    category: 'corporate',
    color: '#80CBC4',
    position: getPosition(8, 12),
    size: 1.0,
    description: '総務・庶務業務',
    responsibilities: [
      '備品・消耗品管理',
      '施設管理',
      '郵便物・宅配便対応',
      '来客対応',
    ],
    requestableServices: [
      '備品発注',
      '会議室予約',
      '郵送・発送手配',
      '施設修繕依頼',
    ],
  },
  {
    name: 'イベント運営課',
    shortName: 'イベント運営課',
    managerName: '福田萌',
    category: 'corporate',
    color: '#009688',
    position: getPosition(9, 12),
    size: 1.0,
    description: '社内外イベントの企画運営',
    responsibilities: [
      '社内イベント企画',
      'セミナー・勉強会運営',
      '懇親会・交流会',
      '外部イベント出展',
    ],
    requestableServices: [
      'イベント企画相談',
      '会場手配',
      'ケータリング手配',
      '参加者管理',
    ],
  },
  {
    name: '託児ルーム運営課',
    shortName: '託児ルーム運営課',
    managerName: '福田麻琴',
    category: 'corporate',
    color: '#00897B',
    position: getPosition(10, 12),
    size: 1.0,
    description: '託児ルームの運営管理',
    responsibilities: [
      '託児サービス運営',
      '保育スタッフ管理',
      '安全管理',
      '利用者対応',
    ],
    requestableServices: [
      '託児利用予約',
      '一時預かり相談',
      '利用スケジュール確認',
      '緊急連絡',
    ],
  },

  // ===== 営業系（1課 + 4衛星）=====
  {
    name: '営業課',
    shortName: '営業課',
    managerName: '神谷',
    category: 'sales',
    color: '#FFD54F',
    position: getPosition(11, 12),
    size: 1.2,
    description: '営業・顧客開拓',
    sections: [
      { name: '愛知・関西【歯科】営業課', manager: '後藤優衣子' },
      { name: '関東【歯科】営業課', manager: '※空席/青木' },
      { name: '緑区【健診】営業課', manager: '神谷彩乃（兼）' },
      { name: '金沢【健診】営業課', manager: '神谷彩乃（兼）' },
    ],
    responsibilities: [
      '新規顧客開拓',
      '既存顧客フォロー',
      '契約交渉・締結',
      '売上管理',
    ],
    requestableServices: [
      '顧客紹介依頼',
      '営業同行',
      '提案資料作成サポート',
      '契約書確認',
    ],
  },
];

// カテゴリ名のマッピング
export const CATEGORY_LABELS: Record<DepartmentCategory, string> = {
  marketing: '広報・マーケ',
  accounting: '経理',
  corporate: 'コーポレート',
  sales: '営業',
};

// 部門支援者（オレンジ楕円）のマッピング
export const DIVISION_SUPPORTERS: Record<string, string> = {
  'マーケティング課': '石黒',
  'デザイン課': '石黒',
  'CS課': '石黒',
  '事業分析課': '石黒',
  '経営管理課': '石黒',
  '経理課': '黒瀬',
  '人材開発課': '中村',
  '東日本採用課': '中村',
  '庶務課': '中村',
  'イベント運営課': '中村',
  '託児ルーム運営課': '中村',
  '営業課': '神谷',
};
