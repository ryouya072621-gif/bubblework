import React from 'react';
import type { DemoTaskRequest } from '../../types';
import { INITIAL_DEPARTMENTS } from '../../constants/organization';
import { STATUS_COLORS, PRIORITY_LABELS, isMyTurn } from '../../constants/demoTaskRequests';
import { Avatar } from '../common';
import { getManagerByDepartment, getRelativeTime } from '../../constants/demoUsers';

interface TaskCardProps {
  task: DemoTaskRequest;
  myDepartmentIndex: number;
  onClick?: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  myDepartmentIndex,
  onClick,
}) => {
  const fromDept = INITIAL_DEPARTMENTS[task.fromDepartmentIndex];
  const toDept = INITIAL_DEPARTMENTS[task.toDepartmentIndex];
  const isRequester = task.fromDepartmentIndex === myDepartmentIndex;
  const otherDept = isRequester ? toDept : fromDept;
  const myTurn = isMyTurn(task, myDepartmentIndex);

  // ステータスに応じたアイコン
  const getStatusIcon = () => {
    switch (task.status) {
      case 'pending':
        return '⏳';
      case 'accepted':
        return '✓';
      case 'in_progress':
        return '🔄';
      case 'review':
        return '👁';
      case 'revision':
        return '✏️';
      case 'completed':
        return '✓';
      case 'rejected':
        return '✗';
      default:
        return '📝';
    }
  };

  // ステータスラベル
  const getStatusLabel = () => {
    const labels: Record<string, string> = {
      draft: '下書き',
      pending: '承認待ち',
      accepted: '承認済み',
      rejected: '却下',
      in_progress: '作業中',
      review: 'レビュー待ち',
      revision: '修正依頼',
      completed: '完了',
    };
    return labels[task.status] || task.status;
  };

  return (
    <div
      className={`task-card ${myTurn ? 'my-turn' : ''}`}
      onClick={onClick}
      style={{
        borderLeftColor: STATUS_COLORS[task.status],
      }}
    >
      {/* ヘッダー: タイトル + 対応必要インジケーター */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="task-card-title">{task.title}</h4>
        {myTurn && (
          <span className="turn-badge">
            対応が必要
          </span>
        )}
      </div>

      {/* 依頼方向（アバター付き） */}
      {(() => {
        const fromManager = getManagerByDepartment(task.fromDepartmentIndex);
        const toManager = getManagerByDepartment(task.toDepartmentIndex);
        // 最新の履歴からアクティビティ時間を取得
        const lastActivity = task.history?.[task.history.length - 1];
        const lastActivityTime = lastActivity?.timestamp || task.createdAt;

        return (
          <>
            <div className="task-card-direction">
              {fromManager && (
                <Avatar
                  name={fromManager.name}
                  color={fromManager.avatarColor}
                  size="sm"
                  isOnline={fromManager.isOnline}
                  showOnlineIndicator
                />
              )}
              <span className="dept-name-small">{fromDept.shortName}</span>
              <span className="arrow">→</span>
              {toManager && (
                <Avatar
                  name={toManager.name}
                  color={toManager.avatarColor}
                  size="sm"
                  isOnline={toManager.isOnline}
                  showOnlineIndicator
                />
              )}
              <span className="dept-name-small">{toDept.shortName}</span>
            </div>
            {/* 最終アクティビティ */}
            <div className="text-xs text-white/40 mt-2">
              {getRelativeTime(lastActivityTime)} に更新
            </div>
          </>
        );
      })()}

      {/* ステータス + 優先度 */}
      <div className="flex items-center justify-between mt-3">
        <span
          className="status-badge"
          style={{ backgroundColor: `${STATUS_COLORS[task.status]}20`, color: STATUS_COLORS[task.status] }}
        >
          {getStatusIcon()} {getStatusLabel()}
        </span>
        <span className={`priority-badge priority-${task.priority}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>
      </div>

      {/* 期限（あれば） */}
      {task.dueDate && (
        <div className="task-card-due">
          期限: {task.dueDate.toLocaleDateString('ja-JP')}
        </div>
      )}
    </div>
  );
};
