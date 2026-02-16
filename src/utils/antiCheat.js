/**
 * Anti-cheat protection utilities
 * Detects system date tampering and prevents manipulation
 */

const LAST_TIMESTAMP_KEY = 'streak_last_timestamp';
const LAST_DATE_KEY = 'streak_last_date';

/**
 * Get current timestamp
 */
export const getCurrentTimestamp = () => {
  return Date.now();
};

/**
 * Store last known timestamp and date
 */
export const storeTimestamp = () => {
  const timestamp = getCurrentTimestamp();
  const date = new Date().toISOString().split('T')[0];
  localStorage.setItem(LAST_TIMESTAMP_KEY, timestamp.toString());
  localStorage.setItem(LAST_DATE_KEY, date);
};

/**
 * Check if system date was tampered with
 */
export const detectTampering = () => {
  const lastTimestamp = localStorage.getItem(LAST_TIMESTAMP_KEY);
  const lastDate = localStorage.getItem(LAST_DATE_KEY);
  
  if (!lastTimestamp || !lastDate) {
    // First time, store current timestamp
    storeTimestamp();
    return { tampered: false };
  }
  
  const currentTimestamp = getCurrentTimestamp();
  const currentDate = new Date().toISOString().split('T')[0];
  
  // If current timestamp is less than last timestamp, date was moved backward
  if (parseInt(currentTimestamp) < parseInt(lastTimestamp)) {
    return {
      tampered: true,
      message: 'System date tampering detected! Streak updates are frozen.',
    };
  }
  
  // If date moved backward but timestamp didn't decrease significantly, suspicious
  const dateDiff = new Date(currentDate) - new Date(lastDate);
  if (dateDiff < 0) {
    return {
      tampered: true,
      message: 'System date tampering detected! Streak updates are frozen.',
    };
  }
  
  // Update stored timestamp
  storeTimestamp();
  
  return { tampered: false };
};

/**
 * Initialize anti-cheat system
 */
export const initAntiCheat = () => {
  if (!localStorage.getItem(LAST_TIMESTAMP_KEY)) {
    storeTimestamp();
  }
};

