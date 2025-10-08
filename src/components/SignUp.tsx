import { useState } from 'react';
import type { FormEvent } from 'react';
import { authService } from '../services/authService';
import type { SignUpCredentials } from '../services/authService';

interface SignUpProps {
  onSuccess: (token: string, username: string) => void;
  onSwitchToLogin: () => void;
}

export default function SignUp({ onSuccess, onSwitchToLogin }: SignUpProps) {
  const [credentials, setCredentials] = useState<SignUpCredentials>({
    username: '',
    email: '',
    password: '',
    password2: '',
  });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (credentials.password !== credentials.password2) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await authService.signup(credentials);
      authService.saveToken(response.token);
      onSuccess(response.token, response.username);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-5">
      <h2 className="text-left text-3xl font-bold mb-4 text-english_violet">Sign Up</h2>
      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="mb-4">
          <label htmlFor="username" className="form-label">
            Username
          </label>
          <input
            id="username"
            type="text"
            value={credentials.username}
            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
            required
            className="form-input"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={credentials.email}
            onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
            required
            className="form-input"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={credentials.password}
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
            required
            className="form-input"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="password2" className="form-label">
            Confirm Password
          </label>
          <input
            id="password2"
            type="password"
            value={credentials.password2}
            onChange={(e) => setCredentials({ ...credentials, password2: e.target.value })}
            required
            className="form-input"
          />
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary"
        >
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
      </form>

      <p className="mt-5 text-center text-black">
        Already have an account?{' '}
        <button
          onClick={onSwitchToLogin}
          className="link-button"
        >
          Login
        </button>
      </p>
    </div>
  );
}
