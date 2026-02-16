/**
 * Simple password hashing function (basic encoding)
 * Note: This is for frontend-only demo. In production, use proper backend hashing.
 */
export const hashPassword = (password) => {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString(36);
};

/**
 * Verify password against hash
 */
export const verifyPassword = (password, hash) => {
  return hashPassword(password) === hash;
};

