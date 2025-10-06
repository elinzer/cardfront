import { useState } from 'react';
import Login from '../components/Login';
import SignUp from '../components/SignUp';

interface AuthProps {
  onAuthSuccess: (token: string, username: string) => void;
}

export default function Auth({ onAuthSuccess }: AuthProps) {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div>
      {showLogin ? (
        <Login
          onSuccess={onAuthSuccess}
          onSwitchToSignup={() => setShowLogin(false)}
        />
      ) : (
        <SignUp
          onSuccess={onAuthSuccess}
          onSwitchToLogin={() => setShowLogin(true)}
        />
      )}
    </div>
  );
}
