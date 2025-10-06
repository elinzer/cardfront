interface NavbarProps {
  user: { username: string; token: string } | null;
  onLoginClick: () => void;
  onLogout: () => void;
  onHomeClick: () => void;
}

export default function Navbar({ user, onLoginClick, onLogout, onHomeClick }: NavbarProps) {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-english_violet border-b-2 border-rust">
      <h1
        onClick={onHomeClick}
        className="m-0 text-2xl cursor-pointer text-wheat hover:text-wheat-700 transition-colors"
      >
        Good Cards
      </h1>

      <div>
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-wheat">Welcome, {user.username}</span>
            <button
              onClick={onLogout}
              className="px-4 py-2 text-base bg-lapis_lazuli text-wheat border-none rounded cursor-pointer hover:bg-lapis_lazuli-600 transition-colors focus:outline-none focus:ring-2 focus:ring-rust focus:ring-offset-2"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={onLoginClick}
            className="px-4 py-2 text-base bg-lapis_lazuli text-wheat border-none rounded cursor-pointer hover:bg-lapis_lazuli-600 transition-colors focus:outline-none focus:ring-2 focus:ring-rust focus:ring-offset-2"
          >
            Login / Sign Up
          </button>
        )}
      </div>
    </nav>
  );
}
