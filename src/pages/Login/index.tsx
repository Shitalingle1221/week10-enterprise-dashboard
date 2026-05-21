// src/pages/Login.tsx

import { useState } from 'react';

import { Link, useLocation, useNavigate } from 'react-router-dom';

import { useLoginMutation } from '@/services/api/authApi';

import { useDispatch } from 'react-redux';

import { setCredentials } from '@/features/auth/authSlice';

export const Login = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const location = useLocation();

  const from = (
    location.state as {
      from?: {
        pathname: string;
        search?: string;
        hash?: string;
      };
    } | null
  )?.from;

  const redirectTo = from ? `${from.pathname}${from.search ?? ''}${from.hash ?? ''}` : '/';

  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const [login, { isLoading }] = useLoginMutation();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await login({
        email,
        password,
      }).unwrap();

      dispatch(setCredentials(response));

      navigate(redirectTo, {
        replace: true,
      });
    } catch (error) {
      console.error(error);

      alert('Invalid credentials');
    }
  };

  return (
    <form
      onSubmit={handleLogin}
      style={{
        width: '100%',
        maxWidth: '396px',
        minHeight: '440px',
        padding: '3rem 2.65rem 2.5rem',
        borderRadius: '7px',
        background: '#ffffff',
        boxShadow: '0 16px 40px rgba(15, 23, 42, 0.16)',
      }}
    >
      <h2
        style={{
          margin: '0 0 0.7rem',
          color: '#4b5563',
          fontSize: '1.5rem',
          fontWeight: 500,
          textAlign: 'center',
        }}
      >
        Login
      </h2>

      <div
        style={{
          marginBottom: '1rem',
        }}
      >
        <label
          htmlFor="email"
          style={{
            display: 'block',
            marginBottom: '0.25rem',
            color: '#111827',
            fontSize: '0.8rem',
          }}
        >
          Email:
        </label>

        <input
          id="email"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: '100%',
            height: '56px',
            boxSizing: 'border-box',
            padding: '0 1.25rem',
            border: '1px solid #e5e7eb',
            outline: 'none',
            color: '#111827',
            fontSize: '0.85rem',
          }}
        />
      </div>

      <div
        style={{
          marginBottom: '0.5rem',
        }}
      >
        <label
          htmlFor="password"
          style={{
            display: 'block',
            marginBottom: '0.25rem',
            color: '#111827',
            fontSize: '0.8rem',
          }}
        >
          Password:
        </label>

        <input
          id="password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: '100%',
            height: '56px',
            boxSizing: 'border-box',
            padding: '0 1.25rem',
            border: '1px solid #e5e7eb',
            outline: 'none',
            color: '#111827',
            fontSize: '0.85rem',
          }}
        />
      </div>

      <label
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.25rem',
          marginBottom: '1rem',
          color: '#4b5563',
          fontSize: '0.75rem',
          cursor: 'pointer',
        }}
      >
        <input
          type="checkbox"
          checked={showPassword}
          onChange={(e) => setShowPassword(e.target.checked)}
          style={{
            width: '11px',
            height: '11px',
            margin: 0,
          }}
        />
        Show Password
      </label>

      <button
        type="submit"
        disabled={isLoading}
        style={{
          width: '100%',
          height: '47px',
          border: 'none',
          background: isLoading ? '#6aa9bb' : '#0783a0',
          color: '#ffffff',
          fontSize: '0.8rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          cursor: isLoading ? 'not-allowed' : 'pointer',
        }}
      >
        {isLoading ? 'Signing in...' : 'Sign In'}
      </button>

      <div
        style={{
          marginTop: '1.75rem',
          color: '#4b5563',
          fontSize: '0.8rem',
          lineHeight: 1.75,
          textAlign: 'center',
        }}
      >
        <div>
          Forgot{' '}
          <a
            href="#forgot-username"
            style={{
              color: '#0783a0',
              textDecoration: 'none',
            }}
          >
            Username
          </a>{' '}
          /{' '}
          <a
            href="#forgot-password"
            style={{
              color: '#0783a0',
              textDecoration: 'none',
            }}
          >
            Password
          </a>{' '}
          ?
        </div>

        <div>
          Don&apos;t have an account?{' '}
          <Link
            to="/auth/register"
            style={{
              color: '#0783a0',
              textDecoration: 'none',
            }}
          >
            Sign up
          </Link>
        </div>
      </div>
    </form>
  );
};

export default Login;
