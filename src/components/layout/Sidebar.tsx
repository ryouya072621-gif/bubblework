import React from 'react';
import { CATEGORY_LABELS } from '../../constants/organization';
import { COLORS } from '../../constants/colors';
import type { DepartmentCategory } from '../../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory?: DepartmentCategory | null;
  onCategorySelect: (category: DepartmentCategory | null) => void;
}

const categories: DepartmentCategory[] = [
  'marketing',
  'accounting',
  'corporate',
  'sales',
];

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  selectedCategory,
  onCategorySelect,
}) => {
  return (
    <>
      {/* オーバーレイ（モバイル用） */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      {/* サイドバー */}
      <aside
        className={`
          fixed left-0 top-0 bottom-0 w-64 z-40 p-4 pt-20
          transform transition-transform duration-300 ease-in-out
          md:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="glass-card h-full p-4 flex flex-col">
          {/* フィルターセクション */}
          <div className="mb-6">
            <h3 className="text-white/60 text-xs font-medium uppercase tracking-wider mb-3">
              カテゴリ
            </h3>
            <button
              onClick={() => onCategorySelect(null)}
              className={`
                w-full text-left px-3 py-2 rounded-lg mb-1 transition-colors
                ${!selectedCategory ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5'}
              `}
            >
              すべて表示
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => onCategorySelect(category)}
                className={`
                  w-full text-left px-3 py-2 rounded-lg mb-1 flex items-center gap-2 transition-colors
                  ${selectedCategory === category ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5'}
                `}
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[category] }}
                />
                {CATEGORY_LABELS[category]}
              </button>
            ))}
          </div>

          {/* クイックアクション */}
          <div className="mb-6">
            <h3 className="text-white/60 text-xs font-medium uppercase tracking-wider mb-3">
              クイックアクション
            </h3>
            <button className="w-full glass-button text-left text-sm text-white flex items-center gap-2 mb-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              業務を追加
            </button>
            <button className="w-full glass-button text-left text-sm text-white flex items-center gap-2 mb-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              タスク依頼
            </button>
            <button className="w-full glass-button text-left text-sm text-white flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              連携を追加
            </button>
          </div>

          {/* 凡例 */}
          <div className="mt-auto">
            <h3 className="text-white/60 text-xs font-medium uppercase tracking-wider mb-3">
              凡例
            </h3>
            <div className="text-xs text-white/50 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-0.5 bg-blue-400" />
                <span>連携</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-0.5 bg-purple-400" />
                <span>プロジェクト</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full border-2 border-white/30" />
                <span>部署バブル</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
