import { useState } from 'react';
import dayjs from 'dayjs';
import { motion } from 'framer-motion';
import { getCalendarGrid, formatDate, getToday } from '../utils/date';
import { useStreakStore } from '../store/streakStore';

/**
 * Calendar Component
 * Displays monthly calendar with completed days highlighted
 */
export const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { practiceHistory } = useStreakStore();
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;
  const monthName = dayjs(currentDate).format('MMMM YYYY');
  
  const calendarGrid = getCalendarGrid(year, month);
  const today = getToday();
  
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 2, 1));
  };
  
  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month, 1));
  };
  
  const goToToday = () => {
    setCurrentDate(new Date());
  };
  
  const isCompleted = (date) => {
    return date && practiceHistory.includes(date);
  };
  
  const isToday = (date) => {
    return date === today;
  };
  
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  return (
    <div className="glass rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold gradient-text">{monthName}</h2>
        <div className="flex gap-2">
          <button
            onClick={goToPreviousMonth}
            className="px-3 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
          >
            ←
          </button>
          <button
            onClick={goToToday}
            className="px-3 py-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors text-sm"
          >
            Today
          </button>
          <button
            onClick={goToNextMonth}
            className="px-3 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
          >
            →
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-semibold text-slate-600 dark:text-slate-400 py-2"
          >
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-2">
        {calendarGrid.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }
          
          const completed = isCompleted(date);
          const isTodayDate = isToday(date);
          
          return (
            <motion.div
              key={date}
              whileHover={{ scale: 1.1 }}
              className={`
                aspect-square rounded-lg flex items-center justify-center text-sm font-medium
                transition-all duration-200 cursor-pointer relative
                ${completed
                  ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-lg'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }
                ${isTodayDate && !completed
                  ? 'ring-2 ring-blue-500 dark:ring-blue-400'
                  : ''
                }
              `}
              title={completed ? `Practiced on ${dayjs(date).format('MMM D, YYYY')}` : ''}
            >
              {dayjs(date).date()}
              {completed && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 rounded-lg bg-green-400/20"
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

