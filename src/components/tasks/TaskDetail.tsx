import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { INITIAL_DEPARTMENTS } from '../../constants/organization';
import { Avatar } from '../common';
import { DEMO_USERS, getRelativeTime } from '../../constants/demoUsers';
import {
  DEMO_TASK_REQUESTS,
  STATUS_COLORS,
  PRIORITY_LABELS,
  ACTION_LABELS,
  isMyTurn,
  getAvailableActions,
} from '../../constants/demoTaskRequests';
import { COLORS } from '../../constants/colors';
import { STATUS_LABELS } from '../../types';
import type { DemoTaskRequest } from '../../types';

interface TaskDetailProps {
  task: DemoTaskRequest;
  myDepartmentIndex: number;
  onClose: () => void;
  onAction?: (action: string) => void;
  onComment?: (comment: string) => void;
}

export const TaskDetail: React.FC<TaskDetailProps> = ({
  task,
  myDepartmentIndex,
  onClose,
  onAction,
  onComment,
}) => {
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fromDept = INITIAL_DEPARTMENTS[task.fromDepartmentIndex];
  const toDept = INITIAL_DEPARTMENTS[task.toDepartmentIndex];
  const isRequester = task.fromDepartmentIndex === myDepartmentIndex;
  const iAmInvolved = isRequester || task.toDepartmentIndex === myDepartmentIndex;
  const myTurn = isMyTurn(task, myDepartmentIndex);
  const availableActions = getAvailableActions(task, myDepartmentIndex);
  const myUser = DEMO_USERS.find(u => u.departmentIndex === myDepartmentIndex);

  const handleSubmitComment = async () => {
    if (!commentText.trim() || isSubmitting) return;
    setIsSubmitting(true);
    onComment?.(commentText.trim());
    setCommentText('');
    setIsSubmitting(false);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('ja-JP', {
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getActionLabel = (action: string): string => {
    const labels: Record<string, string> = {
      accept: '対応を開始',
      reject: '却下する',
      complete: '完了にする',
      comment: 'コメントする',
    };
    return labels[action] || action;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* オーバーレイ */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* モーダル */}
      <div className="relative w-full max-w-2xl mx-4 bg-slate-900 rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
        {/* ヘッダー */}
        <div className="px-6 py-4 border-b border-white/5">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="px-2 py-0.5 rounded text-xs font-medium"
                  style={{
                    backgroundColor: `${STATUS_COLORS[task.status]}20`,
                    color: STATUS_COLORS[task.status],
                  }}
                >
                  {STATUS_LABELS[task.status]}
                </span>
                {myTurn && (
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-amber-500/20 text-amber-400">
                    対応が必要
                  </span>
                )}
              </div>
              <h2 className="text-xl font-semibold text-white">{task.title}</h2>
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

        {/* VS表示 */}
        <div className="px-6 py-6 bg-slate-950/50">
          <div className="flex items-center justify-center gap-8">
            {/* 依頼者 */}
            <div className={`flex-1 text-center p-4 rounded-xl border ${
              task.currentTurn === 'requester' && iAmInvolved
                ? 'border-amber-500/50 bg-amber-500/5'
                : 'border-white/5 bg-white/[0.02]'
            }`}>
              <div
                className="w-12 h-12 mx-auto rounded-full flex items-center justify-center text-white font-bold text-lg mb-2"
                style={{ backgroundColor: COLORS[fromDept.category] }}
              >
                {fromDept.shortName.charAt(0)}
              </div>
              <p className="text-white font-medium text-sm">{fromDept.shortName}</p>
              <p className="text-white/40 text-xs mt-0.5">依頼者</p>
              {task.currentTurn === 'requester' && task.status !== 'completed' && (
                <span className="inline-block mt-2 text-xs text-amber-400">対応が必要</span>
              )}
            </div>

            {/* VS */}
            <div className="text-white/20 font-bold text-lg">VS</div>

            {/* 受信者 */}
            <div className={`flex-1 text-center p-4 rounded-xl border ${
              task.currentTurn === 'assignee' && iAmInvolved
                ? 'border-amber-500/50 bg-amber-500/5'
                : 'border-white/5 bg-white/[0.02]'
            }`}>
              <div
                className="w-12 h-12 mx-auto rounded-full flex items-center justify-center text-white font-bold text-lg mb-2"
                style={{ backgroundColor: COLORS[toDept.category] }}
              >
                {toDept.shortName.charAt(0)}
              </div>
              <p className="text-white font-medium text-sm">{toDept.shortName}</p>
              <p className="text-white/40 text-xs mt-0.5">担当者</p>
              {task.currentTurn === 'assignee' && task.status !== 'completed' && (
                <span className="inline-block mt-2 text-xs text-amber-400">対応が必要</span>
              )}
            </div>
          </div>
        </div>

        {/* 説明 */}
        <div className="px-6 py-4 border-t border-white/5">
          <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-2">
            詳細
          </h3>
          <p className="text-sm text-white/70 leading-relaxed">{task.description}</p>

          {/* メタ情報 */}
          <div className="flex items-center gap-4 mt-4 text-xs text-white/40">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
              </svg>
              優先度: {PRIORITY_LABELS[task.priority]}
            </span>
            {task.dueDate && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                期限: {task.dueDate.toLocaleDateString('ja-JP')}
              </span>
            )}
          </div>
        </div>

        {/* 履歴 */}
        <div className="px-6 py-4 border-t border-white/5">
          <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">
            履歴
          </h3>
          <div className="space-y-3">
            {task.history.map((action, index) => {
              const isLast = index === task.history.length - 1;
              const dept = action.by === 'requester' ? fromDept : toDept;
              return (
                <div key={index} className="flex items-start gap-3">
                  <div className="relative">
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 ${
                        isLast ? 'bg-indigo-500' : 'bg-white/30'
                      }`}
                    />
                    {index < task.history.length - 1 && (
                      <div className="absolute top-3 left-[3px] w-0.5 h-full bg-white/10" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-white/70 font-medium">
                        {ACTION_LABELS[action.action]}
                      </span>
                      <span className="text-white/40">
                        ({dept.shortName} - {action.userName})
                      </span>
                      {isLast && (
                        <span className="text-xs text-indigo-400">← 現在</span>
                      )}
                    </div>
                    {action.comment && (
                      <p className="text-xs text-white/50 mt-0.5 italic">
                        「{action.comment}」
                      </p>
                    )}
                    <p className="text-xs text-white/30 mt-0.5">
                      {formatDate(action.timestamp)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* アクション */}
        {availableActions.length > 0 && (
          <div className="px-6 py-4 border-t border-white/5 bg-slate-950/30">
            <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">
              アクション
            </h3>
            <div className="flex flex-wrap gap-2">
              {availableActions.map((action) => {
                const isPrimary = action === 'accept' || action === 'complete';
                return (
                  <button
                    key={action}
                    onClick={() => onAction?.(action)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isPrimary
                        ? 'bg-indigo-500 hover:bg-indigo-600 text-white'
                        : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10'
                    }`}
                  >
                    {getActionLabel(action)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* コメント入力 */}
        {iAmInvolved && task.status !== 'completed' && task.status !== 'rejected' && (
          <div className="px-6 py-4 border-t border-white/5">
            <h3 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">
              コメント
            </h3>
            <div className="flex items-start gap-3">
              {myUser && (
                <Avatar
                  name={myUser.name}
                  color={myUser.avatarColor}
                  size="sm"
                />
              )}
              <div className="flex-1">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="コメントを追加..."
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-white/30 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-colors resize-none"
                />
                <div className="flex justify-end mt-2">
                  <button
                    onClick={handleSubmitComment}
                    disabled={!commentText.trim() || isSubmitting}
                    className="px-4 py-1.5 rounded-lg text-sm font-medium bg-indigo-500 hover:bg-indigo-600 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    送信
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 完了表示 */}
        {task.status === 'completed' && (
          <div className="px-6 py-4 border-t border-white/5 bg-emerald-500/5">
            <div className="flex items-center gap-2 text-emerald-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">このタスクは完了しました</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
