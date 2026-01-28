import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DepartmentCard } from '../cards';
import { TaskCreateModal } from '../tasks';
import { INITIAL_DEPARTMENTS, CATEGORY_LABELS } from '../../constants/organization';
import { COLORS } from '../../constants/colors';
import type { DepartmentCategory, DemoTaskRequest } from '../../types';

const categories: DepartmentCategory[] = ['marketing', 'accounting', 'corporate', 'sales'];

// スタガーアニメーション用variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 24,
    },
  },
};

export const CardView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<DepartmentCategory | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [targetDepartmentIndex, setTargetDepartmentIndex] = useState<number | null>(null);

  // デモ用: 現在のユーザーの部署（マーケティング課 = 0）
  const myDepartmentIndex = 0;

  const handleRequestTask = (toDepartmentIndex: number) => {
    setTargetDepartmentIndex(toDepartmentIndex);
    setCreateModalOpen(true);
  };

  const handleCreateTask = (taskData: Omit<DemoTaskRequest, 'id' | 'history' | 'createdAt' | 'updatedAt'>) => {
    // デモ用: コンソールにログ出力
    console.log('New task created:', taskData);
    // 実際の実装では、ここでタスクを追加する処理を行う
  };

  // フィルタリングされた部署リスト
  const filteredDepartments = selectedCategory
    ? INITIAL_DEPARTMENTS.filter((dept) => dept.category === selectedCategory)
    : INITIAL_DEPARTMENTS;

  return (
    <div className="h-full overflow-y-auto px-6 py-8">
      {/* ヘッダー */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white tracking-tight mb-2">
          部署一覧
        </h1>
        <p className="text-white/40 text-sm">
          各部署の業務内容と依頼可能なタスクを確認できます
        </p>
      </div>

      {/* カテゴリフィルタ */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`filter-chip ${!selectedCategory ? 'active' : ''}`}
        >
          すべて
          <span className="text-white/30 ml-1">({INITIAL_DEPARTMENTS.length})</span>
        </button>
        {categories.map((category) => {
          const count = INITIAL_DEPARTMENTS.filter((d) => d.category === category).length;
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`filter-chip ${isActive ? 'active' : ''}`}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: COLORS[category] }}
              />
              {CATEGORY_LABELS[category]}
              <span className="text-white/30 ml-1">({count})</span>
            </button>
          );
        })}
      </div>

      {/* カードグリッド - 4カラム最大 */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={selectedCategory ?? 'all'} // フィルタ変更時に再アニメーション
      >
        {filteredDepartments.map((department) => {
          // 元のインデックスを取得
          const originalIndex = INITIAL_DEPARTMENTS.findIndex(
            (d) => d.name === department.name
          );
          return (
            <motion.div key={department.name} variants={cardVariants}>
              <DepartmentCard
                department={department}
                index={originalIndex}
                onRequestTask={() => handleRequestTask(originalIndex)}
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* 空状態 */}
      {filteredDepartments.length === 0 && (
        <div className="text-center py-16">
          <p className="text-white/40 text-sm">該当する部署がありません</p>
        </div>
      )}

      {/* タスク作成モーダル */}
      {targetDepartmentIndex !== null && (
        <TaskCreateModal
          isOpen={createModalOpen}
          onClose={() => {
            setCreateModalOpen(false);
            setTargetDepartmentIndex(null);
          }}
          toDepartmentIndex={targetDepartmentIndex}
          fromDepartmentIndex={myDepartmentIndex}
          onSubmit={handleCreateTask}
        />
      )}
    </div>
  );
};
