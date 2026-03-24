import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Header.css';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="header header-dark"> 
      <div className="container header-container">

        <NavLink to="/" className="logo">
          <div className="logo-icon">
            <svg viewBox="0 0 40 40" className="logo-svg">
              <path 
                d="M20,5 L32,12 L32,25 C32,31 27,36 20,38 C13,36 8,31 8,25 L8,12 L20,5Z" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5"
                className="logo-outline"
              />
              <path 
                d="M20,5 L32,12 L32,25 C32,31 27,36 20,38 C13,36 8,31 8,25 L8,12 L20,5Z" 
                fill="url(#logoGradient)" 
                className="logo-fill"
              />
              <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00a95c" />
                  <stop offset="100%" stopColor="#00cc6e" />
                </linearGradient>
              </defs>
            </svg>
            <div className="logo-pulse"></div>
          </div>
          <div className="logo-text">
            <span className="logo-main">Kaspersky</span>
            <span className="logo-sub">Lab</span>
          </div>
        </NavLink>

        <nav className="nav-desktop">
          <NavLink
            to="/"
            className={({ isActive }) => 
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon">🏠</span>
            <span className="nav-label">Приветствие</span>
            <span className="nav-indicator"></span>
          </NavLink>
          <NavLink
            to="/users"
            className={({ isActive }) => 
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon">👥</span>
            <span className="nav-label">Пользователи</span>
            <span className="nav-indicator"></span>
          </NavLink>
          <NavLink
            to="/groups"
            className={({ isActive }) => 
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon">👥</span>
            <span className="nav-label">Группы</span>
            <span className="nav-indicator"></span>
          </NavLink>
        </nav>

        <button 
          className={`mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Меню"
        >
          <span className="menu-line"></span>
          <span className="menu-line"></span>
          <span className="menu-line"></span>
        </button>

        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-backdrop" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="mobile-menu-content">
            <div className="mobile-menu-header">
              <div className="mobile-logo">
                <div className="mobile-logo-icon">🛡️</div>
                <span>Kaspersky Lab</span>
              </div>
              <button className="mobile-menu-close" onClick={() => setMobileMenuOpen(false)}>
                ✕
              </button>
            </div>
            <nav className="mobile-nav">
              <NavLink
                to="/"
                className={({ isActive }) => 
                  `mobile-nav-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mobile-nav-icon">🏠</span>
                <span className="mobile-nav-label">Приветствие</span>
                <span className="mobile-nav-arrow">→</span>
              </NavLink>
              <NavLink
                to="/users"
                className={({ isActive }) => 
                  `mobile-nav-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mobile-nav-icon">👥</span>
                <span className="mobile-nav-label">Пользователи</span>
                <span className="mobile-nav-arrow">→</span>
              </NavLink>
              <NavLink
                to="/groups"
                className={({ isActive }) => 
                  `mobile-nav-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mobile-nav-icon">👥</span>
                <span className="mobile-nav-label">Группы</span>
                <span className="mobile-nav-arrow">→</span>
              </NavLink>
            </nav>
            <div className="mobile-menu-footer">
              <div className="mobile-stats">
                <div className="mobile-stat">
                  <span className="mobile-stat-value">100%</span>
                  <span className="mobile-stat-label">Безопасность</span>
                </div>
                <div className="mobile-stat">
                  <span className="mobile-stat-value">24/7</span>
                  <span className="mobile-stat-label">Поддержка</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;