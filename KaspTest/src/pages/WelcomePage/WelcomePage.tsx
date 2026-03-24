import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './WelcomePage.css';

function WelcomePage() {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState('');
  const fullText = 'Kaspersky Lab';

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typing);
      }
    }, 100);
    return () => clearInterval(typing);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const stats = [
    { value: '100%', label: 'Защита данных', icon: '🛡️' },
    { value: '24/7', label: 'Мониторинг', icon: '⚡' },
    { value: '50+', label: 'Сотрудников', icon: '👥' },
    { value: '0', label: 'Уязвимостей', icon: '🔒' }
  ];

  return (
    <div className="welcome-page">

      <div className="animated-bg">
        <div className="gradient-sphere"></div>
        <div className="gradient-sphere sphere-2"></div>
        <div className="gradient-sphere sphere-3"></div>
      </div>

      <div 
        className="mouse-follow" 
        style={{ 
          left: mousePosition.x, 
          top: mousePosition.y 
        }}
      />

      <div className="container">
        <div className="welcome-content">

          <div className="logo-animation">
            <div className="shield-icon">
              <svg viewBox="0 0 100 100" className="shield-svg">
                <path 
                  d="M50,10 L85,25 L85,60 C85,75 70,90 50,95 C30,90 15,75 15,60 L15,25 L50,10Z" 
                  fill="none" 
                  stroke="#00a95c" 
                  strokeWidth="2"
                  className="shield-outline"
                />
                <path 
                  d="M50,10 L85,25 L85,60 C85,75 70,90 50,95 C30,90 15,75 15,60 L15,25 L50,10Z" 
                  fill="url(#gradient)" 
                  className="shield-fill"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00a95c" stopOpacity="0.8">
                      <animate 
                        attributeName="stop-color" 
                        values="#00a95c;#00cc6e;#00a95c" 
                        dur="3s" 
                        repeatCount="indefinite" 
                      />
                    </stop>
                    <stop offset="100%" stopColor="#00cc6e" stopOpacity="0.4">
                      <animate 
                        attributeName="stop-color" 
                        values="#00cc6e;#00a95c;#00cc6e" 
                        dur="3s" 
                        repeatCount="indefinite" 
                      />
                    </stop>
                  </linearGradient>
                </defs>
              </svg>
              <div className="pulse-ring"></div>
            </div>
          </div>

          <div className="welcome-badge">
            <span className="badge-icon">🚀</span>
            <span>Kaspersky Internship 2026</span>
            <span className="badge-glow"></span>
          </div>

          <h1 className="welcome-title">
            Добро пожаловать в<br />
            <span className="highlight">
              <span className="typed-text">{typedText}</span>
              <span className="cursor">|</span>
            </span>
            <br />
            <span className="subtitle">систему управления пользователями</span>
          </h1>

          <p className="welcome-description">
            Инновационная платформа для эффективного управления корпоративными данными.
            Безопасность, надежность и производительность в каждой детали.
          </p>

          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="stat-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Управление пользователями</h3>
              <p>Интуитивный интерфейс для работы с данными сотрудников</p>
              <div className="feature-hover-effect"></div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Поиск и сортировка</h3>
              <p>Мгновенный поиск по всем полям с умными фильтрами</p>
              <div className="feature-hover-effect"></div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Группы пользователей</h3>
              <p>Гибкая система организации команд и отделов</p>
              <div className="feature-hover-effect"></div>
            </div>
          </div>

          <div className="welcome-actions">
            <button 
              onClick={() => navigate('/users')} 
              className="btn-primary"
            >
              <span>Начать работу</span>
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            
            <button 
              onClick={() => navigate('/groups')} 
              className="btn-secondary"
            >
              <span>Изучить группы</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>

          <div className="scroll-indicator">
            <div className="mouse">
              <div className="wheel"></div>
            </div>
            <div className="scroll-text">Scroll to explore</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomePage;