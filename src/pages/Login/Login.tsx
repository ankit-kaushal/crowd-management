import { useState, type FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useMock } from '../../api/client';
import { demoUser } from '../../api/mock';
import { Button } from '../../components/Button/Button';
import { EyeIcon, NetworkLines } from '../../components/Icons/Icons';
import { Logo } from '../../components/Logo/Logo';
import { useAuth } from '../../context/AuthContext';
import styles from './Login.module.css';

export default function Login() {
  const { token, login } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const goTo = (location.state as { from?: string } | null)?.from ?? '/';
  if (token) return <Navigate to={goTo} replace />;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      setLoading(false);
    }
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>
        Welcome to the
        <br />
        Crowd Management System
      </h1>

      <form className={styles.card} onSubmit={handleSubmit}>
        <div className={styles.banner}>
          <NetworkLines />
          <Logo />
        </div>

        <div className={styles.fields}>
          <fieldset className={styles.field}>
            <legend>Log In *</legend>
            <input
              aria-label="Log In"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </fieldset>

          <fieldset className={styles.field}>
            <legend>Password *</legend>
            <input
              id="password"
              aria-label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className={showPassword ? styles.eyeOn : styles.eye}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword(!showPassword)}
            >
              <EyeIcon width={24} height={24} />
            </button>
          </fieldset>

          {error && <p role="alert" className={styles.error}>{error}</p>}

          <Button type="submit" fullWidth loading={loading}>
            {loading ? 'Signing in…' : 'Login'}
          </Button>

          {useMock && <p className={styles.hint}>Demo mode: {demoUser.email} / {demoUser.password}</p>}
        </div>
      </form>
    </main>
  );
}
