import { motion } from 'framer-motion';
import { useStreakStore } from '../store/streakStore';

/**
 * Weekly Progress Bar Component
 */
export const WeeklyProgress = () => {
  const { getWeeklyProgress } = useStreakStore();
  const progress = getWeeklyProgress();
  
  return (
    <div className="glass rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold gradient-text">Weekly Progress</h3>
        <span className="text-2xl font-bold text-slate-700 dark:text-slate-300">
          {progress.completed}/{progress.total}
        </span>
      </div>
      
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress.percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
        />
      </div>
      
      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
        {progress.completed === progress.total
          ? 'Perfect week! 🎉'
          : `${progress.total - progress.completed} days remaining this week`
        }
      </p>
    </div>
  );
};

