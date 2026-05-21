import { describe, it, expect, beforeEach } from 'vitest';
import authReducer, { logout, setCredentials } from '../../authSlice';

const testUser = {
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  role: 'user' as const,
  createdAt: '2024-01-01T00:00:00.000Z',
};

describe('authSlice', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should return the initial state', () => {
    expect(authReducer(undefined, { type: 'unknown' })).toEqual({
      user: null,
      token: null,
    });
  });

  it('should handle setCredentials', () => {
    const credentials = {
      user: testUser,
      token: 'test-token',
    };

    const newState = authReducer(undefined, setCredentials(credentials));

    expect(newState.user).toEqual(credentials.user);
    expect(newState.token).toBe(credentials.token);
    expect(localStorage.getItem('token')).toBe(credentials.token);
  });

  it('should handle logout', () => {
    const authenticatedState = {
      user: testUser,
      token: 'test-token',
    };

    localStorage.setItem('token', authenticatedState.token);

    const newState = authReducer(authenticatedState, logout());

    expect(newState.user).toBeNull();
    expect(newState.token).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
  });
});
