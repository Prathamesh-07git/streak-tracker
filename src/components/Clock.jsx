import { useState, useEffect } from 'react';
import dayjs from 'dayjs';

/**
 * Live Clock Component
 * Displays current time and date
 */
export const Clock = () => {
  const [time, setTime] = useState(dayjs());
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(dayjs());
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="glass rounded-2xl p-6 shadow-xl text-center">
      <div className="text-4xl font-bold gradient-text mb-2">
        {time.format('HH:mm:ss')}
      </div>
      <div className="text-lg text-slate-600 dark:text-slate-400">
        {time.format('dddd, MMMM D, YYYY')}
      </div>
    </div>
  );
};

