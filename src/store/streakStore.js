import { create } from 'zustand';
import { getToday, formatDate, isSameDay, getDaysDifference, isYesterday } from '../utils/date';
import { detectTampering, initAntiCheat } from '../utils/antiCheat';

/**
 * Initialize anti-cheat on module load
 */
initAntiCheat();

/**
 * Get streak storage key for a specific user
 */
const getStreakStorageKey = (userId) => {
  return `streak-storage-${userId}`;
};

/**
 * Load streak data from localStorage for a specific user
 */
const loadStreakData = (userId) => {
  if (!userId) return null;
  try {
    const data = localStorage.getItem(getStreakStorageKey(userId));
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading streak data:', error);
  }
  return null;
};

/**
 * Save streak data to localStorage for a specific user
 */
const saveStreakData = (userId, state) => {
  if (!userId) return;
  try {
    const dataToSave = {
      currentStreak: state.currentStreak,
      longestStreak: state.longestStreak,
      lastCompletedDate: state.lastCompletedDate,
      totalCompletedDays: state.totalCompletedDays,
      practiceHistory: state.practiceHistory,
    };
    localStorage.setItem(getStreakStorageKey(userId), JSON.stringify(dataToSave));
  } catch (error) {
    console.error('Error saving streak data:', error);
  }
};

export const useStreakStore = create((set, get) => ({
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      totalCompletedDays: 0,
      practiceHistory: [],
      tamperingDetected: false,
      currentUserId: null,
      
      // Initialize streak data for a user
      initUserStreak: (userId) => {
        if (!userId) return;
        const savedData = loadStreakData(userId);
        let initialState = savedData || {
          currentStreak: 0,
          longestStreak: 0,
          lastCompletedDate: null,
          totalCompletedDays: 0,
          practiceHistory: [],
        };
        
        // Recalculate current streak if last practice was more than 1 day ago
        if (initialState.lastCompletedDate) {
          const today = getToday();
          const daysSinceLastPractice = getDaysDifference(initialState.lastCompletedDate, today);
          
          // If more than 1 day has passed, reset streak to 0
          if (daysSinceLastPractice > 1) {
            initialState.currentStreak = 0;
          }
        }
        
        set({
          ...initialState,
          currentUserId: userId,
          tamperingDetected: false,
        });
      },
      
      // Mark practice for today
      markPractice: () => {
        const state = get();
        
        if (!state.currentUserId) {
          return {
            success: false,
            error: 'User not initialized. Please log in again.',
          };
        }
        
        const tampering = detectTampering();
        
        if (tampering.tampered) {
          set({ tamperingDetected: true });
          return {
            success: false,
            error: tampering.message,
          };
        }
        
        const today = getToday();
        
        // Check if already practiced today
        if (state.practiceHistory.includes(today)) {
          return {
            success: false,
            error: 'You have already marked practice for today!',
          };
        }
        
        // Check if last practice was yesterday (consecutive)
        const wasConsecutive = state.lastCompletedDate && 
          (isSameDay(state.lastCompletedDate, today) === false) &&
          (getDaysDifference(state.lastCompletedDate, today) === 1);
        
        // Check if last practice was today (shouldn't happen, but double check)
        if (state.lastCompletedDate && isSameDay(state.lastCompletedDate, today)) {
          return {
            success: false,
            error: 'You have already marked practice for today!',
          };
        }
        
        // Update streak
        let newStreak = 1;
        if (wasConsecutive) {
          newStreak = state.currentStreak + 1;
        } else if (state.lastCompletedDate) {
          // Missed a day, reset streak
          newStreak = 1;
        }
        
        // Update longest streak
        const newLongestStreak = Math.max(state.longestStreak, newStreak);
        
        // Update practice history
        const newHistory = [...state.practiceHistory, today];
        
        const newState = {
          currentStreak: newStreak,
          longestStreak: newLongestStreak,
          lastCompletedDate: today,
          totalCompletedDays: state.totalCompletedDays + 1,
          practiceHistory: newHistory,
          tamperingDetected: false,
        };
        
        set(newState);
        saveStreakData(state.currentUserId, newState);
        
        return {
          success: true,
          streak: newStreak,
          isMilestone: newStreak === 7 || newStreak === 30 || newStreak === 100,
        };
      },
      
      // Check if user missed yesterday
      checkMissedYesterday: () => {
        const state = get();
        if (!state.lastCompletedDate) return false;
        
        const yesterday = formatDate(new Date(Date.now() - 86400000));
        const lastDate = formatDate(state.lastCompletedDate);
        
        // If last practice was before yesterday, user missed
        return lastDate < yesterday && !isYesterday(state.lastCompletedDate);
      },
      
      // Get weekly progress (current week)
      getWeeklyProgress: () => {
        const state = get();
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay() + 1); // Monday
        
        const weekDates = [];
        for (let i = 0; i < 7; i++) {
          const date = new Date(startOfWeek);
          date.setDate(startOfWeek.getDate() + i);
          weekDates.push(formatDate(date));
        }
        
        const completedDays = weekDates.filter(date => 
          state.practiceHistory.includes(date)
        ).length;
        
        return {
          completed: completedDays,
          total: 7,
          percentage: (completedDays / 7) * 100,
        };
      },
      
      // Reset streak (for testing/debugging - should be protected in production)
      resetStreak: () => {
        const state = get();
        if (!state.currentUserId) return;
        
        const resetState = {
          currentStreak: 0,
          longestStreak: 0,
          lastCompletedDate: null,
          totalCompletedDays: 0,
          practiceHistory: [],
          tamperingDetected: false,
        };
        set(resetState);
        saveStreakData(state.currentUserId, resetState);
      },
    })
);

