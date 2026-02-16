import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { useAuthStore } from '../store/authStore';
import { useStreakStore } from '../store/streakStore';
import { Calendar } from '../components/Calendar';
import { WeeklyProgress } from '../components/WeeklyProgress';
import { Clock } from '../components/Clock';
import { ThemeToggle } from '../components/ThemeToggle';

/**
 * Dashboard Page Component
 * Main page showing streak tracking and stats
 */
export const Dashboard = () => {
  const { user, logout } = useAuthStore();
  const {
    currentStreak,
    longestStreak,
    lastCompletedDate,
    totalCompletedDays,
    markPractice,
    checkMissedYesterday,
    tamperingDetected,
    initUserStreak,
  } = useStreakStore();
  
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isMarking, setIsMarking] = useState(false);
  const [missedYesterday, setMissedYesterday] = useState(false);
  
  const navigate = useNavigate();
  
  // Initialize user streak data on mount
  useEffect(() => {
    if (user?.id) {
      initUserStreak(user.id);
    }
  }, [user?.id, initUserStreak]);
  
  // Check for missed yesterday on mount
  useEffect(() => {
    if (checkMissedYesterday()) {
      setMissedYesterday(true);
    }
  }, [checkMissedYesterday]);
  
  // Generate motivational message
  useEffect(() => {
    const messages = [
      `Day ${currentStreak} of becoming a Java & DSA Master 🚀`,
      `Day ${currentStreak} of coding excellence 💻`,
      `Day ${currentStreak} of building your future ⚡`,
      `Day ${currentStreak} of consistent practice 🎯`,
      `Day ${currentStreak} of mastering algorithms 🔥`,
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    setMessage(randomMessage);
  }, [currentStreak]);
  
  const handleMarkPractice = async () => {
    setError('');
    setIsMarking(true);
    
    const result = markPractice();
    
    if (result.success) {
      if (result.isMilestone) {
        setShowConfetti(true);
        setConfettiKey(prev => prev + 1);
        setTimeout(() => setShowConfetti(false), 5000);
      }
      
      // Reset missed yesterday alert if practice is marked
      setMissedYesterday(false);
    } else {
      setError(result.error);
    }
    
    setIsMarking(false);
  };
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };
  
  return (
    <div className="min-h-screen p-4 md:p-8">
      {showConfetti && (
        <Confetti
          key={confettiKey}
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={500}
        />
      )}
      
      <ThemeToggle />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
              Welcome back, {user?.username}! 👋
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {message}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="mt-4 md:mt-0 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors text-sm font-medium"
          >
            Logout
          </button>
        </motion.div>
        
        {/* Tampering Warning */}
        <AnimatePresence>
          {tamperingDetected && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg text-red-700 dark:text-red-400"
            >
              ⚠️ System date tampering detected! Streak updates are frozen.
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Missed Yesterday Alert */}
        <AnimatePresence>
          {missedYesterday && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mb-6 p-4 bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg text-yellow-700 dark:text-yellow-400 flex items-center justify-between"
            >
              <span>⚠️ You missed yesterday! Don't break your streak!</span>
              <button
                onClick={() => setMissedYesterday(false)}
                className="ml-4 text-yellow-700 dark:text-yellow-400 hover:text-yellow-900 dark:hover:text-yellow-300"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg text-red-700 dark:text-red-400"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Main Streak Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-8 md:p-12 shadow-2xl mb-8 text-center"
        >
          <motion.div
            key={currentStreak}
            initial={{ scale: 0.5, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 10,
            }}
            className="mb-6"
          >
            <div className="text-6xl md:text-8xl font-bold gradient-text mb-4">
              {currentStreak}
            </div>
            <div className="text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-300">
              Day Streak 🔥
            </div>
          </motion.div>
          
          <motion.button
            onClick={handleMarkPractice}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isMarking || tamperingDetected}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isMarking ? 'Marking...' : '✅ Mark Practice for Today'}
          </motion.button>
        </motion.div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-6 shadow-xl"
          >
            <div className="text-3xl font-bold gradient-text mb-2">
              {longestStreak}
            </div>
            <div className="text-slate-600 dark:text-slate-400">
              Longest Streak
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6 shadow-xl"
          >
            <div className="text-3xl font-bold gradient-text mb-2">
              {totalCompletedDays}
            </div>
            <div className="text-slate-600 dark:text-slate-400">
              Total Days
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-6 shadow-xl"
          >
            <div className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Last Practice
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {formatDate(lastCompletedDate)}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Clock />
          </motion.div>
        </div>
        
        {/* Calendar and Weekly Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Calendar />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <WeeklyProgress />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

