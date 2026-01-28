import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ActivityItem, type Activity } from './ActivityItem';
import { DEMO_TASK_REQUESTS } from '../../constants/demoTaskRequests';
import { DEMO_USERS, AVATAR_COLORS } from '../../constants/demoUsers';
import { INITIAL_DEPARTMENTS } from '../../constants/organization';

interface ActivitySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  myDepartmentIndex?: number;
}

// デモ用: 既存タスクの履歴からアクティビティを生成
const generateActivitiesFromTasks = (): Activity[] => {
  const activities: Activity[] = [];

  DEMO_TASK_REQUESTS.forEach((task) => {
    task.history?.forEach((action, idx) => {
      const isRequester = action.by === 'requester';
      const deptIndex = isRequester ? task.fromDepartmentIndex : task.toDepartmentIndex;
      const user = DEMO_USERS.find((u) => u.departmentIndex === deptIndex);

      activities.push({
        id: `${task.id}-${idx}`,
        actorName: user?.name || '不明',
        actorDepartmentIndex: deptIndex,
        actorAvatarColor: user?.avatarColor || AVATAR_COLORS[deptIndex % AVATAR_COLORS.length],
        taskId: task.id,
        taskTitle: task.title,
        action: action.action,
        timestamp: action.timestamp,
      });
    });
  });

  // 時間でソート（新しい順）
  return activities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

export const ActivitySidebar: React.FC<ActivitySidebarProps> = ({
  isOpen,
  onClose,
  myDepartmentIndex,
}) => {
  const [filter, setFilter] = useState<'all' | 'related'>('all');
  const [activities, setActivities] = useState<Activity[]>([]);
  const [newActivityIds, setNewActivityIds] = useState<Set<string>>(new Set());

  // 初期データ生成
  useEffect(() => {
    setActivities(generateActivitiesFromTasks());
  }, []);

  // リアルタイム風シミュレーション（15秒ごとに新しいアクティビティ）
  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      // ランダムなタスクとアクションを生成
      const randomTask = DEMO_TASK_REQUESTS[Math.floor(Math.random() * DEMO_TASK_REQUESTS.length)];
      const actions = ['start', 'complete', 'submit', 'approve', 'revision'];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      const isRequester = Math.random() > 0.5;
      const deptIndex = isRequester ? randomTask.fromDepartmentIndex : randomTask.toDepartmentIndex;
      const user = DEMO_USERS.find((u) => u.departmentIndex === deptIndex);

      const newActivity: Activity = {
        id: `new-${Date.now()}`,
        actorName: user?.name || '不明',
        actorDepartmentIndex: deptIndex,
        actorAvatarColor: user?.avatarColor || AVATAR_COLORS[0],
        taskId: randomTask.id,
        taskTitle: randomTask.title,
        action: randomAction,
        timestamp: new Date(),
      };

      setActivities((prev) => [newActivity, ...prev.slice(0, 49)]);
      setNewActivityIds((prev) => new Set(prev).add(newActivity.id));

      // 3秒後に「新しい」フラグを解除
      setTimeout(() => {
        setNewActivityIds((prev) => {
          const next = new Set(prev);
          next.delete(newActivity.id);
          return next;
        });
      }, 3000);
    }, 15000);

    return () => clearInterval(interval);
  }, [isOpen]);

  // フィルタ適用
  const filteredActivities = useMemo(() => {
    if (filter === 'all' || myDepartmentIndex === undefined) {
      return activities;
    }
    return activities.filter((a) => {
      const task = DEMO_TASK_REQUESTS.find((t) => t.id === a.taskId);
      return (
        task?.fromDepartmentIndex === myDepartmentIndex ||
        task?.toDepartmentIndex === myDepartmentIndex
      );
    });
  }, [activities, filter, myDepartmentIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: 320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 320, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="activity-sidebar"
        >
          {/* ヘッダー */}
          <div className="activity-sidebar-header">
            <h2 className="text-lg font-semibold text-white">アクティビティ</h2>
            <button
              onClick={onClose}
              className="text-white/40 hover:text-white/70 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* フィルタ */}
          <div className="activity-filter">
            <button
              onClick={() => setFilter('all')}
              className={`filter-chip-small ${filter === 'all' ? 'active' : ''}`}
            >
              すべて
            </button>
            <button
              onClick={() => setFilter('related')}
              className={`filter-chip-small ${filter === 'related' ? 'active' : ''}`}
            >
              自分に関係
            </button>
          </div>

          {/* アクティビティリスト */}
          <div className="activity-list">
            <AnimatePresence>
              {filteredActivities.slice(0, 20).map((activity) => (
                <ActivityItem
                  key={activity.id}
                  activity={activity}
                  isNew={newActivityIds.has(activity.id)}
                />
              ))}
            </AnimatePresence>

            {filteredActivities.length === 0 && (
              <div className="text-center text-white/40 py-8 text-sm">
                アクティビティはありません
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
