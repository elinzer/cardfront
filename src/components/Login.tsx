import { useState, FormEvent } from 'react';
import { authService } from '../services/authService';
import type { LoginCredentials } from '../services/authService';

interface LoginProps {
  onSuccess: (token: string, username: string) => void;
  onSwitchToSignup: () => void;
}

export default function Login({ onSuccess, onSwitchToSignup }: LoginProps) {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: '',
    password: '',
  });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.login(credentials);
      authService.saveToken(response.token);
      onSuccess(response.token, response.username);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-5">
      <h2 className="text-left text-3xl font-bold mb-4 text-english_violet">Login</h2>
      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="mb-4">
          <label htmlFor="username" className="block mb-2 font-medium text-black">
            Username
          </label>
          <input
            id="username"
            type="text"
            value={credentials.username}
            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
            required
            className="w-full p-3 text-base bg-white text-black border-2 border-english_violet rounded focus:outline-none focus:ring-2 focus:ring-rust focus:border-transparent"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="block mb-2 font-medium text-black">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={credentials.password}
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
            required
            className="w-full p-3 text-base bg-white text-black border-2 border-english_violet rounded focus:outline-none focus:ring-2 focus:ring-rust focus:border-transparent"
          />
        </div>

        {error && (
          <div className="text-rust font-semibold mb-4 p-2 bg-rust-900 border border-rust rounded">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 text-lg font-medium bg-english_violet text-wheat border-none rounded cursor-pointer hover:bg-english_violet-600 transition-colors disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-rust focus:ring-offset-2 focus:ring-offset-wheat"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p className="mt-5 text-center text-black">
        Don't have an account?{' '}
        <button
          onClick={onSwitchToSignup}
          className="bg-transparent border-none text-lapis_lazuli font-semibold underline cursor-pointer hover:text-lapis_lazuli-600 focus:outline-none focus:ring-2 focus:ring-rust rounded"
        >
          Sign up
        </button>
      </p>
    </div>
  );
}
