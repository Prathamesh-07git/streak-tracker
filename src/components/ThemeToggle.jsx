import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Dark Mode Toggle Component
 */
export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('streak-theme');
    if (saved) {
      return saved === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('streak-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('streak-theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 p-3 rounded-full glass shadow-lg hover:shadow-xl transition-all duration-300"
      aria-label="Toggle dark mode"
    >
      <motion.div
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{ duration: 0.3 }}
        className="text-2xl"
      >
        {isDark ? '🌙' : '☀️'}
      </motion.div>
    </button>
  );
};

