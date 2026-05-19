import { describe, it, expect } from 'vitest';
import { authReducer, initialState } from '../reducers/authReducer';

describe('authReducer', () => {
  it('should handle LOGIN_START', () => {
    const action = { type: 'LOGIN_START' };
    const expectedState = { ...initialState, loading: true, error: null };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle LOGIN_SUCCESS', () => {
    const user = { id: '1', email: 'test@example.com', name: 'test' };
    const action = { type: 'LOGIN_SUCCESS', payload: user };
    const expectedState = {
      ...initialState,
      user,
      isAuthenticated: true,
      loading: false,
      error: null
    };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle LOGIN_FAILURE', () => {
    const error = 'Invalid credentials';
    const action = { type: 'LOGIN_FAILURE', payload: error };
    const expectedState = {
      ...initialState,
      user: null,
      isAuthenticated: false,
      loading: false,
      error
    };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle LOGOUT', () => {
    const loggedInState = {
      user: { id: '1', email: 'test@example.com' },
      isAuthenticated: true,
      loading: false,
      error: null
    };
    const action = { type: 'LOGOUT' };
    const expectedState = {
      ...loggedInState,
      user: null,
      isAuthenticated: false,
      loading: false
    };
    expect(authReducer(loggedInState, action)).toEqual(expectedState);
  });
});
