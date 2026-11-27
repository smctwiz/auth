import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="dashboard">
      <header className="topbar">
        <strong>Auth Practice</strong>
        <div className="topbar-right">
          <span className="muted">{user?.email}</span>
          <button className="secondary" onClick={handleLogout}>Log out</button>
        </div>
      </header>

      <main className="content">
        <h1>Welcome, {user?.name} 👋</h1>
        <p className="muted">You are signed in. This page is only visible to authenticated users.</p>

        <div className="grid">
          <section className="card">
            <h2>Profile</h2>
            <dl>
              <dt>ID</dt>
              <dd>{user?.id}</dd>
              <dt>Name</dt>
              <dd>{user?.name}</dd>
              <dt>Email</dt>
              <dd>{user?.email}</dd>
            </dl>
          </section>

          <section className="card">
            <h2>Session</h2>
            <p>Status: <span className="badge">Authenticated</span></p>
            <p className="muted">Try expiring the session on your backend and refreshing.</p>
          </section>

          <section className="card">
            <h2>Practice ideas</h2>
            <ul>
              <li>Refresh / access tokens</li>
              <li>Role-based access</li>
              <li>Password reset flow</li>
              <li>Rate limiting &amp; lockout</li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
