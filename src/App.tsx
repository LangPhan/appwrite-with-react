import { useAuth } from "./libs/hooks/useAuth";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";

function App() {
  const isLoginPage =
    window.location.pathname ===
    "/login";
  const {
    user,
    logout,
    isAuthPending,
    isLoadingUser,
  } = useAuth();

  const userName =
    user?.name?.trim() ||
    user?.email ||
    "Guest";

  const handleLogout = async () => {
    await logout();
    window.location.replace("/login");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a
          href="/"
          className="brand-link"
        >
          Idea Pulse
        </a>
        <div className="topbar-actions">
          {isLoadingUser ? (
            <span className="status-pill">
              Checking session...
            </span>
          ) : user ? (
            <>
              <span className="status-pill">
                {userName}
              </span>
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleLogout}
                disabled={isAuthPending}
              >
                Logout
              </button>
            </>
          ) : (
            <a
              href="/login"
              className="btn btn-outline"
            >
              Login
            </a>
          )}
        </div>
      </header>
      <main className="page-shell">
        {isLoginPage ? (
          <Login />
        ) : (
          <Home />
        )}
      </main>
    </div>
  );
}

export default App;
