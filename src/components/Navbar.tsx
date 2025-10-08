interface NavbarProps {
  user: { username: string; token: string } | null;
  onLoginClick: () => void;
  onLogout: () => void;
  onHomeClick: () => void;
  onCardsClick: () => void;
}

export default function Navbar({ user, onLoginClick, onLogout, onHomeClick, onCardsClick }: NavbarProps) {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-english_violet border-b-2 border-rust">
      <div className="flex items-center gap-6">
        <h1
          onClick={onHomeClick}
          className="m-0 text-2xl cursor-pointer text-wheat hover:text-wheat-700 transition-colors"
        >
          Good Cards
        </h1>
        <button
          onClick={onCardsClick}
          className="text-wheat hover:text-wheat-700 transition-colors font-medium"
        >
          Cards
        </button>
      </div>

      <div>
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-wheat">Welcome, {user.username}</span>
            <button onClick={onLogout} className="btn-secondary">
              Logout
            </button>
          </div>
        ) : (
          <button onClick={onLoginClick} className="btn-secondary">
            Login / Sign Up
          </button>
        )}
      </div>
    </nav>
  );
}
