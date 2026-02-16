import { create } from 'zustand';
import { hashPassword, verifyPassword } from '../utils/password';

const AUTH_TOKEN_KEY = 'streak_auth_token';
const USERS_KEY = 'streak_users';

/**
 * Get users from localStorage
 */
const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

/**
 * Save users to localStorage
 */
const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

/**
 * Get current auth token
 */
const getAuthToken = () => {
  return localStorage.getItem(AUTH_TOKEN_KEY);
};

/**
 * Set auth token
 */
const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
};

/**
 * Get user by token
 */
const getUserByToken = (token) => {
  const users = getUsers();
  return users.find(user => user.token === token);
};

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  
  // Initialize auth state from localStorage
  init: () => {
    const token = getAuthToken();
    if (token) {
      const user = getUserByToken(token);
      if (user) {
        set({ user, isAuthenticated: true });
        return true;
      }
    }
    return false;
  },
  
  // Register new user
  register: (username, email, password) => {
    const users = getUsers();
    
    // Check if email already exists
    if (users.some(user => user.email === email)) {
      return { success: false, error: 'Email already registered' };
    }
    
    // Create new user
    const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const newUser = {
      id: `user_${Date.now()}`,
      username,
      email,
      passwordHash: hashPassword(password),
      token,
      createdAt: new Date().toISOString(),
    };
    
    users.push(newUser);
    saveUsers(users);
    setAuthToken(token);
    
    set({ user: newUser, isAuthenticated: true });
    
    return { success: true };
  },
  
  // Login user
  login: (email, password) => {
    const users = getUsers();
    const user = users.find(u => u.email === email);
    
    if (!user) {
      return { success: false, error: 'Invalid email or password' };
    }
    
    if (!verifyPassword(password, user.passwordHash)) {
      return { success: false, error: 'Invalid email or password' };
    }
    
    setAuthToken(user.token);
    set({ user, isAuthenticated: true });
    
    return { success: true };
  },
  
  // Logout user
  logout: () => {
    setAuthToken(null);
    set({ user: null, isAuthenticated: false });
  },
}));

