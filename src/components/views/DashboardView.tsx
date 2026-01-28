import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { DEMO_TASK_REQUESTS, isMyTurn } from '../../constants/demoTaskRequests';
import { INITIAL_DEPARTMENTS } from '../../constants/organization';
import { COLORS } from '../../constants/colors';
import type { DemoTaskRequest } from '../../types';

interface DashboardViewProps {
  myDepartmentIndex: number;
}

// 統計カードコンポーネント
interface StatCardProps {
  label: string;
  value: number;
  icon: string;
  color: string;
  bgColor: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, color, bgColor }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="card-clean"
  >
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl ${bgColor} flex items-center justify-center text-xl`}>
        {icon}
      </div>
      <div>
        <p className="text-white/40 text-xs uppercase tracking-wider">{label}</p>
        <p className={`text-3xl font-bold ${color}`}>{value}</p>
      </div>
    </div>
  </motion.div>
);

// 部署別タスク数バー
interface DepartmentBarProps {
  name: string;
  color: string;
  count: number;
  maxCount: number;
}

const DepartmentBar: React.FC<DepartmentBarProps> = ({ name, color, count, maxCount }) => {
  const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;

  return (
    <div className="flex items-center gap-3">
      <span className="text-white/60 text-sm w-24 truncate">{name}</span>
      <div className="flex-1 h-6 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
      <span className="text-white/50 text-sm w-8 text-right">{count}</span>
    </div>
  );
};

export const DashboardView: React.FC<DashboardViewProps> = ({ myDepartmentIndex }) => {
  // 統計データを計算
  const stats = useMemo(() => {
    const myTasks = DEMO_TASK_REQUESTS.filter(
      (task) =>
        task.fromDepartmentIndex === myDepartmentIndex ||
        task.toDepartmentIndex === myDepartmentIndex
    );

    const inProgress = myTasks.filter((t) => t.status === 'in_progress').length;
    const completed = myTasks.filter((t) => t.status === 'completed').length;
    const pending = myTasks.filter((t) => t.status === 'pending').length;
    const myTurnCount = myTasks.filter((t) => isMyTurn(t, myDepartmentIndex)).length;

    // 期限が24時間以内のタスク
    const now = new Date();
    const nearDeadline = myTasks.filter((t) => {
      if (!t.dueDate || t.status === 'completed' || t.status === 'rejected') return false;
      const hoursUntil = (new Date(t.dueDate).getTime() - now.getTime()) / (1000 * 60 * 60);
      return hoursUntil > 0 && hoursUntil <= 24;
    }).length;

    return { inProgress, completed, pending, myTurnCount, nearDeadline, total: myTasks.length };
  }, [myDepartmentIndex]);

  // 部署別タスク数
  const departmentStats = useMemo(() => {
    const counts: Record<number, number> = {};

    DEMO_TASK_REQUESTS.forEach((task) => {
      if (task.status !== 'completed' && task.status !== 'rejected') {
        counts[task.toDepartmentIndex] = (counts[task.toDepartmentIndex] || 0) + 1;
      }
    });

    return INITIAL_DEPARTMENTS
      .map((dept, index) => ({
        name: dept.shortName,
        color: COLORS[dept.category],
        count: counts[index] || 0,
      }))
      .filter((d) => d.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, []);

  const maxDeptCount = Math.max(...departmentStats.map((d) => d.count), 1);

  // 最近のアクティビティ
  const recentActivity = useMemo(() => {
    const activities: { task: DemoTaskRequest; action: string; timestamp: Date }[] = [];

    DEMO_TASK_REQUESTS.forEach((task) => {
      task.history.forEach((action) => {
        activities.push({
          task,
          action: action.action,
          timestamp: action.timestamp,
        });
      });
    });

    return activities
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 5);
  }, []);

  const getActionIcon = (action: string): string => {
    const icons: Record<string, string> = {
      create: '📝',
      submit: '📤',
      accept: '✅',
      reject: '❌',
      complete: '🎉',
      comment: '💬',
    };
    return icons[action] || '📋';
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('ja-JP', {
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="h-full overflow-y-auto px-6 py-8">
      {/* ヘッダー */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight mb-2">
          ダッシュボード
        </h1>
        <p className="text-white/40 text-sm">
          タスクの進捗状況と統計を確認できます
        </p>
      </div>

      {/* 統計カード */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="対応が必要"
          value={stats.myTurnCount}
          icon="⚡"
          color="text-amber-400"
          bgColor="bg-amber-500/10"
        />
        <StatCard
          label="進行中"
          value={stats.inProgress}
          icon="🔄"
          color="text-blue-400"
          bgColor="bg-blue-500/10"
        />
        <StatCard
          label="完了"
          value={stats.completed}
          icon="✅"
          color="text-emerald-400"
          bgColor="bg-emerald-500/10"
        />
        <StatCard
          label="期限間近"
          value={stats.nearDeadline}
          icon="⏰"
          color="text-red-400"
          bgColor="bg-red-500/10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 部署別タスク数 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-clean"
        >
          <h3 className="text-white font-semibold mb-4">部署別タスク数</h3>
          <div className="space-y-3">
            {departmentStats.length > 0 ? (
              departmentStats.map((dept, index) => (
                <DepartmentBar
                  key={index}
                  name={dept.name}
                  color={dept.color}
                  count={dept.count}
                  maxCount={maxDeptCount}
                />
              ))
            ) : (
              <p className="text-white/40 text-sm text-center py-4">
                アクティブなタスクはありません
              </p>
            )}
          </div>
        </motion.div>

        {/* 最近のアクティビティ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-clean"
        >
          <h3 className="text-white font-semibold mb-4">最近のアクティビティ</h3>
          <div className="space-y-3">
            {recentActivity.length > 0 ? (
              recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg">{getActionIcon(activity.action)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/80 text-sm truncate">
                      {activity.task.title}
                    </p>
                    <p className="text-white/40 text-xs">
                      {formatDate(activity.timestamp)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-white/40 text-sm text-center py-4">
                アクティビティはありません
              </p>
            )}
          </div>
        </motion.div>
      </div>

      {/* サマリー */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/5"
      >
        <div className="flex flex-wrap items-center gap-4 text-sm text-white/50">
          <span>合計タスク: <strong className="text-white">{stats.total}件</strong></span>
          <span>|</span>
          <span>対応待ち: <strong className="text-white">{stats.pending}件</strong></span>
          <span>|</span>
          <span>進行中: <strong className="text-white">{stats.inProgress}件</strong></span>
          <span>|</span>
          <span>完了: <strong className="text-white">{stats.completed}件</strong></span>
        </div>
      </motion.div>
    </div>
  );
};
