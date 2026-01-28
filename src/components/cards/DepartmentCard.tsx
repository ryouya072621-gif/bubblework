import React from 'react';
import type { InitialDepartment } from '../../constants/organization';
import { DEMO_TASK_REQUESTS } from '../../constants/demoTaskRequests';
import { Avatar } from '../common';
import { getManagerByDepartment, getRelativeTime } from '../../constants/demoUsers';

interface DepartmentCardProps {
  department: InitialDepartment;
  index: number;
  onRequestTask?: () => void;
}

// 部署の一行サマリーを生成
const getOneLinerSummary = (dept: InitialDepartment): string => {
  // requestableServicesの最初の3つを結合
  return dept.requestableServices.slice(0, 3).join(' / ');
};

export const DepartmentCard: React.FC<DepartmentCardProps> = ({
  department,
  index,
  onRequestTask,
}) => {
  // このカードの部署に関連するタスク数を計算
  const relatedTasks = DEMO_TASK_REQUESTS.filter(
    (task) => task.fromDepartmentIndex === index || task.toDepartmentIndex === index
  );
  const inProgressCount = relatedTasks.filter((t) => t.status === 'in_progress').length;
  const pendingCount = relatedTasks.filter((t) => t.status === 'pending').length;
  const totalActive = pendingCount + inProgressCount;

  return (
    <div className="card-clean">
      {/* ヘッダー: ドット + 部署名 */}
      <div className="flex items-start gap-3 mb-4">
        <div
          className="w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0"
          style={{ backgroundColor: department.color }}
        />
        <div className="flex-1 min-w-0">
          <h3 className="dept-name">{department.shortName}</h3>
          <p className="dept-summary truncate">{getOneLinerSummary(department)}</p>
        </div>
        {/* タスク数バッジ */}
        {totalActive > 0 && (
          <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-white/50 flex-shrink-0">
            {totalActive}件
          </span>
        )}
      </div>

      {/* 担当者 + オンライン状態 + 進行状況 */}
      {(() => {
        const manager = getManagerByDepartment(index);
        return (
          <div className="flex items-center gap-3 text-sm mb-5">
            {manager && (
              <div className="flex items-center gap-2">
                <Avatar
                  name={manager.name}
                  color={manager.avatarColor}
                  size="sm"
                  isOnline={manager.isOnline}
                  showOnlineIndicator
                />
                <span className="dept-manager">{manager.name}</span>
                <span className={`text-xs ${manager.isOnline ? 'text-emerald-400' : 'text-white/30'}`}>
                  {manager.isOnline ? 'オンライン' : getRelativeTime(manager.lastActivityAt)}
                </span>
              </div>
            )}
            {!manager && (
              <span className="dept-manager">担当: {department.managerName}</span>
            )}
            {inProgressCount > 0 && (
              <span className="text-white/40 ml-auto">進行中: {inProgressCount}件</span>
            )}
          </div>
        );
      })()}

      {/* 区切り線 */}
      <div className="border-t border-white/5 my-5" />

      {/* 依頼できること */}
      <div>
        <p className="section-label">依頼できること</p>
        <div className="flex flex-wrap">
          {department.requestableServices.slice(0, 4).map((service, i) => (
            <span key={i} className="tag-clean">
              {service}
            </span>
          ))}
        </div>
      </div>

      {/* 営業課の場合はサブセクション表示 */}
      {department.sections && department.sections.length > 0 && (
        <div className="mt-5 pt-5 border-t border-white/5">
          <p className="section-label flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: department.color }}
            />
            配下の課 ({department.sections.length})
          </p>
          <div className="space-y-1.5">
            {department.sections.map((section, i) => (
              <div key={i} className="text-white/60 text-sm">
                {section.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* アクション */}
      <div className="mt-6 flex justify-end">
        <button onClick={onRequestTask} className="btn-primary-subtle">
          依頼する
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};
