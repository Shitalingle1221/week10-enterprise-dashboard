import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/app/hooks';
import { useRegisterMutation, useLoginMutation } from '@/services/api/authApi';
import { setCredentials } from '@/features/auth/authSlice';

export const Register = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [registerMutation, { isLoading: isRegistering }] = useRegisterMutation();
  const [loginMutation] = useLoginMutation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      await registerMutation({ email, password, name }).unwrap();
      const result = await loginMutation({ email, password }).unwrap();
      dispatch(setCredentials(result));
      navigate('/', { replace: true });
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '400px' }}>
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Sign Up</h2>
      {error && (
        <div
          style={{
            padding: '0.75rem',
            marginBottom: '1rem',
            backgroundColor: '#fee2e2',
            color: '#991b1b',
            borderRadius: '0.375rem',
          }}
        >
          {error}
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
      >
        <div>
          <label
            htmlFor="name"
            style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.375rem',
            }}
          />
        </div>
        <div>
          <label
            htmlFor="email"
            style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.375rem',
            }}
          />
        </div>
        <div>
          <label
            htmlFor="password"
            style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.375rem',
            }}
          />
        </div>
        <div>
          <label
            htmlFor="confirmPassword"
            style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}
          >
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '0.375rem',
            }}
          />
        </div>
        <button
          type="submit"
          disabled={isRegistering}
          style={{
            padding: '0.75rem',
            backgroundColor: isRegistering ? '#9ca3af' : '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '0.375rem',
            cursor: isRegistering ? 'not-allowed' : 'pointer',
            fontSize: '1rem',
          }}
        >
          {isRegistering ? 'Signing up...' : 'Sign Up'}
        </button>
      </form>
      <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>
        Already have an account?{' '}
        <a href="/auth/login" style={{ color: '#3b82f6' }}>
          Sign in
        </a>
      </p>
    </div>
  );
};
