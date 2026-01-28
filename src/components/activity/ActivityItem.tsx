import React from 'react';
import { motion } from 'framer-motion';
import { Avatar } from '../common';
import { INITIAL_DEPARTMENTS } from '../../constants/organization';
import { getRelativeTime } from '../../constants/demoUsers';

export interface Activity {
  id: string;
  actorName: string;
  actorDepartmentIndex: number;
  actorAvatarColor: string;
  taskId: string;
  taskTitle: string;
  action: string;
  timestamp: Date;
}

// アクションの日本語ラベル
const ACTION_LABELS: Record<string, string> = {
  create: 'を作成しました',
  submit: 'を提出しました',
  accept: 'を承認しました',
  reject: 'を却下しました',
  start: 'の作業を開始しました',
  complete: 'を完了しました',
  request_review: 'のレビューを依頼しました',
  approve: 'を承認しました',
  revision: 'の修正を依頼しました',
};

// アクションのアイコン
const ACTION_ICONS: Record<string, string> = {
  create: '📝',
  submit: '📤',
  accept: '✓',
  reject: '✗',
  start: '▶',
  complete: '✓',
  request_review: '👁',
  approve: '✓',
  revision: '✏️',
};

interface ActivityItemProps {
  activity: Activity;
  isNew?: boolean;
}

export const ActivityItem: React.FC<ActivityItemProps> = ({ activity, isNew = false }) => {
  const dept = INITIAL_DEPARTMENTS[activity.actorDepartmentIndex];
  const actionLabel = ACTION_LABELS[activity.action] || 'を更新しました';
  const actionIcon = ACTION_ICONS[activity.action] || '📝';

  return (
    <motion.div
      initial={isNew ? { opacity: 0, x: 20 } : false}
      animate={{ opacity: 1, x: 0 }}
      className="activity-item"
    >
      <Avatar
        name={activity.actorName}
        color={activity.actorAvatarColor}
        size="sm"
      />
      <div className="flex-1 min-w-0">
        <div className="activity-text">
          <span className="activity-actor">{activity.actorName}</span>
          <span className="text-white/40">（{dept?.shortName}）</span>
        </div>
        <div className="activity-action">
          <span className="activity-icon">{actionIcon}</span>
          <span className="activity-task truncate">{activity.taskTitle}</span>
          <span className="text-white/50">{actionLabel}</span>
        </div>
        <div className="activity-time">{getRelativeTime(activity.timestamp)}</div>
      </div>
    </motion.div>
  );
};
