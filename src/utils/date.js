import dayjs from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';

dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);

/**
 * Format date to YYYY-MM-DD string
 */
export const formatDate = (date) => {
  return dayjs(date).format('YYYY-MM-DD');
};

/**
 * Get today's date as YYYY-MM-DD
 */
export const getToday = () => {
  return formatDate(new Date());
};

/**
 * Check if two dates are the same day
 */
export const isSameDay = (date1, date2) => {
  return formatDate(date1) === formatDate(date2);
};

/**
 * Check if date is yesterday
 */
export const isYesterday = (date) => {
  return formatDate(date) === formatDate(dayjs().subtract(1, 'day'));
};

/**
 * Check if date is today
 */
export const isToday = (date) => {
  return formatDate(date) === formatDate(new Date());
};

/**
 * Get days difference between two dates
 */
export const getDaysDifference = (date1, date2) => {
  return dayjs(date2).diff(dayjs(date1), 'day');
};

/**
 * Get start of week (Monday)
 */
export const getStartOfWeek = (date) => {
  return dayjs(date).startOf('week').add(1, 'day'); // Monday
};

/**
 * Get all dates in a month
 */
export const getDatesInMonth = (year, month) => {
  const start = dayjs(`${year}-${month}-01`);
  const end = start.endOf('month');
  const dates = [];
  
  let current = start.startOf('month');
  while (current.isSameOrBefore(end)) {
    dates.push(formatDate(current));
    current = current.add(1, 'day');
  }
  
  return dates;
};

/**
 * Get calendar grid for a month (with padding for week alignment)
 */
export const getCalendarGrid = (year, month) => {
  const dates = getDatesInMonth(year, month);
  const firstDate = dayjs(`${year}-${month}-01`);
  const firstDayOfWeek = firstDate.day(); // 0 = Sunday, 1 = Monday, etc.
  
  // Adjust for Monday as first day
  const paddingStart = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;
  
  const grid = [];
  
  // Add padding days from previous month
  for (let i = 0; i < paddingStart; i++) {
    grid.push(null);
  }
  
  // Add current month dates
  dates.forEach(date => {
    grid.push(date);
  });
  
  // Add padding to make it 42 days (6 weeks)
  while (grid.length < 42) {
    grid.push(null);
  }
  
  return grid;
};

