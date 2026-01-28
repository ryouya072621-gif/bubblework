import { useState, useEffect, useCallback } from 'react';
import { DEMO_TASK_REQUESTS } from '../constants/demoTaskRequests';
import type { DemoTaskRequest } from '../types';

export interface Notification {
  id: string;
  type: 'turn' | 'deadline' | 'comment' | 'status_change';
  taskId: string;
  taskTitle: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
}

interface UseNotificationsOptions {
  myDepartmentIndex: number;
}

export const useNotifications = ({ myDepartmentIndex }: UseNotificationsOptions) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // 通知を生成
  const generateNotifications = useCallback(() => {
    const newNotifications: Notification[] = [];

    DEMO_TASK_REQUESTS.forEach((task) => {
      const isMyTask =
        task.fromDepartmentIndex === myDepartmentIndex ||
        task.toDepartmentIndex === myDepartmentIndex;

      if (!isMyTask) return;

      const isRequester = task.fromDepartmentIndex === myDepartmentIndex;
      const isMyTurn =
        (task.currentTurn === 'requester' && isRequester) ||
        (task.currentTurn === 'assignee' && !isRequester);

      // 手番通知
      if (isMyTurn && task.status !== 'completed' && task.status !== 'rejected') {
        newNotifications.push({
          id: `turn-${task.id}`,
          type: 'turn',
          taskId: task.id,
          taskTitle: task.title,
          message: '対応が必要です',
          timestamp: task.updatedAt,
          isRead: false,
        });
      }

      // 期限通知（24時間以内）
      if (task.dueDate && task.status !== 'completed' && task.status !== 'rejected') {
        const now = new Date();
        const dueDate = new Date(task.dueDate);
        const hoursUntilDue = (dueDate.getTime() - now.getTime()) / (1000 * 60 * 60);

        if (hoursUntilDue > 0 && hoursUntilDue <= 24) {
          newNotifications.push({
            id: `deadline-${task.id}`,
            type: 'deadline',
            taskId: task.id,
            taskTitle: task.title,
            message: '期限が近づいています',
            timestamp: new Date(),
            isRead: false,
          });
        }
      }

      // 最新のアクションからコメント通知を生成
      const lastAction = task.history[task.history.length - 1];
      if (lastAction && lastAction.action === 'comment') {
        const wasMe =
          (lastAction.by === 'requester' && isRequester) ||
          (lastAction.by === 'assignee' && !isRequester);

        if (!wasMe) {
          newNotifications.push({
            id: `comment-${task.id}-${lastAction.timestamp.getTime()}`,
            type: 'comment',
            taskId: task.id,
            taskTitle: task.title,
            message: `${lastAction.userName}がコメントしました`,
            timestamp: lastAction.timestamp,
            isRead: false,
          });
        }
      }
    });

    // 時間順にソート
    newNotifications.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    setNotifications(newNotifications);
    setUnreadCount(newNotifications.filter((n) => !n.isRead).length);
  }, [myDepartmentIndex]);

  // 初期化
  useEffect(() => {
    generateNotifications();
  }, [generateNotifications]);

  // 通知を既読にする
  const markAsRead = useCallback((notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === notificationId ? { ...n, isRead: true } : n
      )
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  }, []);

  // すべて既読にする
  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
  }, []);

  // 通知を追加（外部から呼び出し用）
  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `${notification.type}-${Date.now()}`,
      timestamp: new Date(),
      isRead: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
    setUnreadCount((prev) => prev + 1);
  }, []);

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    addNotification,
    refresh: generateNotifications,
  };
};
