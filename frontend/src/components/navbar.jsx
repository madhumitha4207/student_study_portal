
import { Link } from 'react-router-dom';

function Navbar({ user, searchQuery = '', setSearchQuery }) {
  return (
    <header className="topbar">
      <input
        type="text"
        className="search-input"
        placeholder="Search materials, subjects..."
        value={searchQuery}
        onChange={(e) =>
          setSearchQuery && setSearchQuery(e.target.value)
        }
      />

      <div className="topbar-right">
        {!user ? (
          <>
            <Link
              to="/login"
              className="btn-mint"
              style={{ textDecoration: 'none' }}
            >
              Login
            </Link>

            <Link
              to="/register"
              className="btn-primary"
              style={{ textDecoration: 'none' }}
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <span
              title="Notifications"
              style={{ fontSize: '18px', cursor: 'pointer' }}
            >
              🔔
            </span>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: '600', fontSize: '14px' }}>
                {user.username}
              </div>

              <div style={{
                fontSize: '12px',
                color: 'var(--text-muted)'
              }}>
                {user.is_staff ? 'Admin' : 'Student'}
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
