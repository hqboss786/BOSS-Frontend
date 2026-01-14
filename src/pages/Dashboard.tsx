import { useAuth } from '../contexts/AuthContext'
import ThemeSwitcher from '../components/ThemeSwitcher'
import './Dashboard.css'

function Dashboard() {
  const { user, signOut } = useAuth()

  const getInitials = () => {
    if (user?.first_name && user?.last_name) {
      return `${user.first_name[0]}${user.last_name[0]}`.toUpperCase()
    }
    return user?.username?.substring(0, 2).toUpperCase() || 'U'
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo-section">
            <img src="/logo.svg" alt="BOSS" className="dashboard-logo" />
            <h1>BOSS Dashboard</h1>
          </div>
          <div className="header-right-section">
            <ThemeSwitcher />
            <div className="user-section">
              <div className="user-info">
                <div className="user-avatar">{getInitials()}</div>
                <div className="user-details">
                  <span className="user-name">
                    {user?.first_name || user?.last_name
                      ? `${user?.first_name || ''} ${user?.last_name || ''}`.trim()
                      : user?.username}
                  </span>
                  <span className="user-email">{user?.email}</span>
                </div>
              </div>
              <button onClick={signOut} className="btn btn-signout">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="welcome-section">
          <h2>Welcome back{user?.first_name ? `, ${user.first_name}` : ''}!</h2>
          <p>Your business command center is ready.</p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-icon">📊</div>
            <h3>Analytics</h3>
            <p>Track your business metrics</p>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">👥</div>
            <h3>Team</h3>
            <p>Manage your team members</p>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">📋</div>
            <h3>Projects</h3>
            <p>View and manage projects</p>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">⚙️</div>
            <h3>Settings</h3>
            <p>Configure your account</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
