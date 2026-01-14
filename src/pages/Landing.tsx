import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import ThemeSwitcher from '../components/ThemeSwitcher'
import './Landing.css'

function Landing() {
  const navigate = useNavigate()
  const { isAuthenticated, user, signOut } = useAuth()

  const getInitials = () => {
    if (user?.first_name && user?.last_name) {
      return `${user.first_name[0]}${user.last_name[0]}`.toUpperCase()
    }
    return user?.username?.substring(0, 2).toUpperCase() || 'U'
  }

  return (
    <div className="landing">
      {/* Fixed Header */}
      <header className="landing-header">
        <div className="header-container">
          <div className="header-logo">
            <img src="/logo.svg" alt="BOSS" />
            <span>BOSS</span>
          </div>
          <div className="header-right">
            <ThemeSwitcher />
            <div className="header-auth">
              {!isAuthenticated ? (
                <>
                  <button onClick={() => navigate('/signin')} className="btn-header btn-signin">
                    Sign In
                  </button>
                  <button onClick={() => navigate('/signup')} className="btn-header btn-signup">
                    Sign Up
                  </button>
                </>
              ) : (
                <div className="user-menu">
                  <button onClick={() => navigate('/dashboard')} className="user-button">
                    <div className="user-avatar-small">{getInitials()}</div>
                    <span>{user?.username}</span>
                  </button>
                  <button onClick={signOut} className="btn-header btn-signout-header">
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <img src="/logo.svg" alt="BOSS Logo" className="logo" />
            <h1 className="hero-title">
              <span className="brand">BOSS</span>
              <span className="subtitle">Business Operating Super System</span>
            </h1>
            <p className="hero-description">
              The all-in-one platform to streamline your business operations,
              boost productivity, and drive growth with intelligent automation.
            </p>
            <div className="cta-buttons">
              <button className="btn btn-primary">Get Started</button>
              <button className="btn btn-secondary">Watch Demo</button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Everything You Need to Run Your Business</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Real-Time Analytics</h3>
              <p>Track your business metrics and make data-driven decisions instantly.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>Smart Automation</h3>
              <p>Automate repetitive tasks and focus on what matters most.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Team Collaboration</h3>
              <p>Keep your team aligned with powerful collaboration tools.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Enterprise Security</h3>
              <p>Bank-level security to keep your business data safe and compliant.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Ready</h3>
              <p>Access your business from anywhere, on any device.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Built for speed with cutting-edge technology stack.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="tech-stack">
        <div className="container">
          <h2 className="section-title">Built with Modern Technology</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <div className="tech-badge">Go</div>
              <p>High-performance backend</p>
            </div>
            <div className="tech-item">
              <div className="tech-badge">React</div>
              <p>Dynamic user interface</p>
            </div>
            <div className="tech-item">
              <div className="tech-badge">TypeScript</div>
              <p>Type-safe development</p>
            </div>
            <div className="tech-item">
              <div className="tech-badge">PostgreSQL</div>
              <p>Reliable data storage</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Business?</h2>
            <p>Join hundreds of businesses already using BOSS to streamline their operations.</p>
            <button className="btn btn-primary btn-large">Start Your Free Trial</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <img src="/logo.svg" alt="BOSS" className="footer-logo" />
              <p>BOSS - Business Operating Super System</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Product</h4>
                <a href="#features">Features</a>
                <a href="#pricing">Pricing</a>
                <a href="#demo">Demo</a>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
                <a href="#careers">Careers</a>
              </div>
              <div className="footer-column">
                <h4>Resources</h4>
                <a href="#docs">Documentation</a>
                <a href="#support">Support</a>
                <a href="#blog">Blog</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 BOSS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
