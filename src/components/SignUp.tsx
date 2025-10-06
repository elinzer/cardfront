import { useState, FormEvent } from 'react';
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
          <label htmlFor="email" className="block mb-2 font-medium text-black">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={credentials.email}
            onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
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

        <div className="mb-4">
          <label htmlFor="password2" className="block mb-2 font-medium text-black">
            Confirm Password
          </label>
          <input
            id="password2"
            type="password"
            value={credentials.password2}
            onChange={(e) => setCredentials({ ...credentials, password2: e.target.value })}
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
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
      </form>

      <p className="mt-5 text-center text-black">
        Already have an account?{' '}
        <button
          onClick={onSwitchToLogin}
          className="bg-transparent border-none text-lapis_lazuli font-semibold underline cursor-pointer hover:text-lapis_lazuli-600 focus:outline-none focus:ring-2 focus:ring-rust rounded"
        >
          Login
        </button>
      </p>
    </div>
  );
}
