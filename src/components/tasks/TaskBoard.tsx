import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DemoTaskRequest } from '../../types';
import { DEMO_TASK_REQUESTS, isMyTurn } from '../../constants/demoTaskRequests';
import { INITIAL_DEPARTMENTS } from '../../constants/organization';
import { TaskCard } from './TaskCard';
import { TaskDetail } from './TaskDetail';

// タスクカードのアニメーション
const taskCardVariants = {
  hidden: { opacity: 0, y: 15, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } },
};

interface TaskBoardProps {
  // デモ用: 現在ログイン中のユーザーの部署インデックス
  currentDepartmentIndex?: number;
}

export const TaskBoard: React.FC<TaskBoardProps> = ({
  currentDepartmentIndex = 0, // デフォルトはマーケティング課
}) => {
  // 選択中の部署（デモ用切り替え）
  const [selectedDeptIndex, setSelectedDeptIndex] = useState(currentDepartmentIndex);

  // 選択中のタスク（詳細表示用）
  const [selectedTask, setSelectedTask] = useState<DemoTaskRequest | null>(null);

  // フィルタ: 送信/受信
  const [filter, setFilter] = useState<'all' | 'sent' | 'received'>('all');

  // 関連タスクをフィルタリング
  const relevantTasks = useMemo(() => {
    return DEMO_TASK_REQUESTS.filter((task) => {
      const isRelated =
        task.fromDepartmentIndex === selectedDeptIndex ||
        task.toDepartmentIndex === selectedDeptIndex;

      if (!isRelated) return false;

      if (filter === 'sent') {
        return task.fromDepartmentIndex === selectedDeptIndex;
      }
      if (filter === 'received') {
        return task.toDepartmentIndex === selectedDeptIndex;
      }
      return true;
    });
  }, [selectedDeptIndex, filter]);

  // カラム分け
  const columns = useMemo(() => {
    const yourTurn: DemoTaskRequest[] = [];
    const waiting: DemoTaskRequest[] = [];
    const completed: DemoTaskRequest[] = [];

    relevantTasks.forEach((task) => {
      if (task.status === 'completed' || task.status === 'rejected') {
        completed.push(task);
      } else if (isMyTurn(task, selectedDeptIndex)) {
        yourTurn.push(task);
      } else {
        waiting.push(task);
      }
    });

    return { yourTurn, waiting, completed };
  }, [relevantTasks, selectedDeptIndex]);

  const currentDept = INITIAL_DEPARTMENTS[selectedDeptIndex];

  return (
    <div className="h-full overflow-y-auto px-6 py-8">
      {/* ヘッダー */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight mb-2">
          タスクボード
        </h1>
        <p className="text-white/40 text-sm">
          部署間のタスク依頼を管理できます
        </p>
      </div>

      {/* 部署選択（デモ用） */}
      <div className="mb-6">
        <label className="text-white/50 text-xs mb-2 block">現在の部署（デモ用切り替え）</label>
        <select
          value={selectedDeptIndex}
          onChange={(e) => setSelectedDeptIndex(Number(e.target.value))}
          className="dept-select"
        >
          {INITIAL_DEPARTMENTS.map((dept, index) => (
            <option key={dept.name} value={index}>
              {dept.shortName}
            </option>
          ))}
        </select>
      </div>

      {/* 現在の部署表示 */}
      <div className="flex items-center gap-3 mb-6 p-4 rounded-lg bg-white/5">
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: currentDept.color }}
        />
        <span className="text-white font-medium">{currentDept.shortName}</span>
        <span className="text-white/40 text-sm">としてログイン中</span>
      </div>

      {/* フィルタ */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`filter-chip ${filter === 'all' ? 'active' : ''}`}
        >
          すべて ({relevantTasks.length})
        </button>
        <button
          onClick={() => setFilter('sent')}
          className={`filter-chip ${filter === 'sent' ? 'active' : ''}`}
        >
          送信した依頼
        </button>
        <button
          onClick={() => setFilter('received')}
          className={`filter-chip ${filter === 'received' ? 'active' : ''}`}
        >
          受信した依頼
        </button>
      </div>

      {/* カンバンボード */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* あなたの手番 */}
        <div className="kanban-column">
          <div className="kanban-header your-turn">
            <span className="kanban-title">あなたの手番</span>
            <span className="kanban-count">{columns.yourTurn.length}</span>
          </div>
          <div className="kanban-content">
            {columns.yourTurn.length === 0 ? (
              <div className="kanban-empty">
                対応待ちのタスクはありません
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {columns.yourTurn.map((task, index) => (
                  <motion.div
                    key={task.id}
                    variants={taskCardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ delay: index * 0.05 }}
                  >
                    <TaskCard
                      task={task}
                      myDepartmentIndex={selectedDeptIndex}
                      onClick={() => setSelectedTask(task)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* 相手待ち */}
        <div className="kanban-column">
          <div className="kanban-header waiting">
            <span className="kanban-title">相手待ち</span>
            <span className="kanban-count">{columns.waiting.length}</span>
          </div>
          <div className="kanban-content">
            {columns.waiting.length === 0 ? (
              <div className="kanban-empty">
                待機中のタスクはありません
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {columns.waiting.map((task, index) => (
                  <motion.div
                    key={task.id}
                    variants={taskCardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ delay: index * 0.05 }}
                  >
                    <TaskCard
                      task={task}
                      myDepartmentIndex={selectedDeptIndex}
                      onClick={() => setSelectedTask(task)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* 完了 */}
        <div className="kanban-column">
          <div className="kanban-header completed">
            <span className="kanban-title">完了</span>
            <span className="kanban-count">{columns.completed.length}</span>
          </div>
          <div className="kanban-content">
            {columns.completed.length === 0 ? (
              <div className="kanban-empty">
                完了したタスクはありません
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {columns.completed.map((task, index) => (
                  <motion.div
                    key={task.id}
                    variants={taskCardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ delay: index * 0.05 }}
                  >
                    <TaskCard
                      task={task}
                      myDepartmentIndex={selectedDeptIndex}
                      onClick={() => setSelectedTask(task)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>

      {/* タスク詳細モーダル */}
      {selectedTask && (
        <TaskDetail
          task={selectedTask}
          myDepartmentIndex={selectedDeptIndex}
          onClose={() => setSelectedTask(null)}
          onAction={(action) => {
            console.log(`Action: ${action} on task ${selectedTask.id}`);
            // デモ用: 実際の処理は行わない
            setSelectedTask(null);
          }}
        />
      )}
    </div>
  );
};
