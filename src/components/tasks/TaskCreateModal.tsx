import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { INITIAL_DEPARTMENTS } from '../../constants/organization';
import { COLORS } from '../../constants/colors';
import { PRIORITY_LABELS } from '../../constants/demoTaskRequests';
import type { Priority, DemoTaskRequest } from '../../types';

interface TaskCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  toDepartmentIndex: number;
  fromDepartmentIndex: number;
  onSubmit: (task: Omit<DemoTaskRequest, 'id' | 'history' | 'createdAt' | 'updatedAt'>) => void;
}

export const TaskCreateModal: React.FC<TaskCreateModalProps> = ({
  isOpen,
  onClose,
  toDepartmentIndex,
  fromDepartmentIndex,
  onSubmit,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');

  const fromDept = INITIAL_DEPARTMENTS[fromDepartmentIndex];
  const toDept = INITIAL_DEPARTMENTS[toDepartmentIndex];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      fromDepartmentIndex,
      toDepartmentIndex,
      status: 'pending',
      currentTurn: 'assignee',
      priority,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    });

    // フォームリセット
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={handleOverlayClick}
        >
          {/* オーバーレイ */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* モーダル */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg mx-4 bg-slate-900 rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* ヘッダー */}
            <div className="px-6 py-4 border-b border-white/5">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-white">新規タスク依頼</h2>
                  <p className="text-sm text-white/50 mt-1">
                    {fromDept.shortName} → {toDept.shortName}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white/70 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* 依頼先情報 */}
            <div className="px-6 py-4 bg-slate-950/50 border-b border-white/5">
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: COLORS[toDept.category] }}
                >
                  {toDept.shortName.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-medium">{toDept.shortName}</p>
                  <p className="text-xs text-white/40">担当: {toDept.managerName}</p>
                </div>
              </div>
            </div>

            {/* フォーム */}
            <form onSubmit={handleSubmit}>
              <div className="px-6 py-5 space-y-5">
                {/* タイトル */}
                <div>
                  <label className="block text-xs font-medium text-white/40 uppercase tracking-wider mb-2">
                    タイトル <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="依頼内容を簡潔に"
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors"
                    required
                  />
                </div>

                {/* 説明 */}
                <div>
                  <label className="block text-xs font-medium text-white/40 uppercase tracking-wider mb-2">
                    詳細説明
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="依頼の詳細、背景、期待する成果など"
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors resize-none"
                  />
                </div>

                {/* 優先度 + 期限 */}
                <div className="grid grid-cols-2 gap-4">
                  {/* 優先度 */}
                  <div>
                    <label className="block text-xs font-medium text-white/40 uppercase tracking-wider mb-2">
                      優先度
                    </label>
                    <div className="flex gap-2">
                      {(['high', 'medium', 'low'] as Priority[]).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPriority(p)}
                          className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                            priority === p
                              ? p === 'high'
                                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                                : p === 'medium'
                                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-white/5 text-white/50 border border-transparent hover:bg-white/10'
                          }`}
                        >
                          {PRIORITY_LABELS[p]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 期限 */}
                  <div>
                    <label className="block text-xs font-medium text-white/40 uppercase tracking-wider mb-2">
                      期限
                    </label>
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors [color-scheme:dark]"
                    />
                  </div>
                </div>
              </div>

              {/* アクション */}
              <div className="px-6 py-4 border-t border-white/5 bg-slate-950/30 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                >
                  キャンセル
                </button>
                <button
                  type="submit"
                  disabled={!title.trim()}
                  className="px-5 py-2 rounded-lg text-sm font-medium bg-indigo-500 hover:bg-indigo-600 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  依頼を送信
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
