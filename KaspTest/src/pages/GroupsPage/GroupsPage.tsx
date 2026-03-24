import React, { useState, useEffect } from 'react';
import groupsData from '../../data/groups.json';
import './GroupsPage.css';

interface User {
  id: number;
  name: string;
  email: string;
  group: string;
  phone: string;
}

interface Group {
  id: number;
  name: string;
  description: string;
  users: number[]; 
}

const GroupsPage: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [animateIn, setAnimateIn] = useState(false);
  const [hoveredGroup, setHoveredGroup] = useState<number | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_URL = 'http://localhost:3001/users';

  useEffect(() => {
    setAnimateIn(true);
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Ошибка загрузки');
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError('Не удалось загрузить пользователей');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getGroupUsers = (groupName: string): User[] => {
    return users.filter(user => user.group === groupName);
  };

  const getGroupUsersByIds = (userIds: number[]): User[] => {
    return users.filter(user => userIds.includes(user.id));
  };

  const getGroupColor = (groupName: string) => {
    const colors: { [key: string]: string } = {
      'Руководство': '#ff6b6b',
      'Бухгалтерия': '#4ecdc4',
      'Разработка': '#45b7d1',
      'Отдел кадров': '#96ceb4',
      'Маркетинг': '#feca57'
    };
    return colors[groupName] || '#00a95c';
  };

  const openModal = (group: Group) => setSelectedGroup(group);
  const closeModal = () => setSelectedGroup(null);

  const totalMembers = groupsData.groups.reduce((total, group) => {
    return total + getGroupUsers(group.name).length;
  }, 0);

  if (loading) {
    return (
      <div className="groups-page">
        <div className="container">
          <div className="loading-spinner">Загрузка пользователей...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="groups-page">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`groups-page ${animateIn ? 'animate-in' : ''}`}>
      <div className="groups-bg-pattern"></div>
      
      <div className="container">
        <div className="groups-header">
          <div className="header-decoration">
            <div className="decoration-line"></div>
            <div className="decoration-circle"></div>
          </div>
          <h1 className="page-title">
            <span className="title-icon">👥</span>
            Группы пользователей
          </h1>
          <p className="page-subtitle">
            Организация сотрудников по отделам и направлениям
          </p>
          <div className="stats-summary">
            <div className="stat-item">
              <span className="stat-number">{groupsData.groups.length}</span>
              <span className="stat-label">Групп</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">{totalMembers}</span>
              <span className="stat-label">Участников</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">{users.length}</span>
              <span className="stat-label">Всего пользователей</span>
            </div>
          </div>
        </div>

        <div className="groups-grid">
          {groupsData.groups.map((group, index) => {
            const groupUsers = getGroupUsers(group.name);
            const groupColor = getGroupColor(group.name);
            
            return (
              <div 
                key={group.id} 
                className={`group-card ${hoveredGroup === group.id ? 'hovered' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={() => setHoveredGroup(group.id)}
                onMouseLeave={() => setHoveredGroup(null)}
              >
                <div className="card-glow" style={{ background: `radial-gradient(circle at 50% 0%, ${groupColor}20, transparent)` }}></div>
                
                <div className="group-card-header">
                  <div className="group-icon-wrapper" style={{ background: `${groupColor}20` }}>
                    <div className="group-icon">
                      {group.name === 'Руководство' && '👔'}
                      {group.name === 'Бухгалтерия' && '💰'}
                      {group.name === 'Разработка' && '💻'}
                      {group.name === 'Отдел кадров' && '📋'}
                      {group.name === 'Маркетинг' && '📢'}
                    </div>
                  </div>
                  <div className="group-info">
                    <h2 className="group-name">{group.name}</h2>
                    <div className="group-stats">
                      <span className="member-count">{groupUsers.length} участников</span>
                    </div>
                  </div>
                </div>
                
                <p className="group-description">{group.description}</p>
                
                <div className="group-members-preview">
                  {groupUsers.slice(0, 4).map((user, idx) => (
                    <div 
                      key={user.id} 
                      className="member-avatar"
                      style={{ transform: `translateX(-${idx * 8}px)`, zIndex: 4 - idx }}
                      title={user.name}
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  ))}
                  {groupUsers.length > 4 && (
                    <div className="member-avatar more">
                      +{groupUsers.length - 4}
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => openModal(group)}
                  className="btn-view-users"
                  style={{ borderColor: groupColor, color: groupColor }}
                >
                  <span>Просмотреть участников</span>
                  <span className="btn-arrow">→</span>
                </button>
              </div>
            );
          })}
        </div>

        {selectedGroup && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-header-content">
                  <div className="modal-icon-wrapper" style={{ background: `${getGroupColor(selectedGroup.name)}20` }}>
                    <span className="modal-icon">
                      {selectedGroup.name === 'Руководство' && '👔'}
                      {selectedGroup.name === 'Бухгалтерия' && '💰'}
                      {selectedGroup.name === 'Разработка' && '💻'}
                      {selectedGroup.name === 'Отдел кадров' && '📋'}
                      {selectedGroup.name === 'Маркетинг' && '📢'}
                    </span>
                  </div>
                  <div>
                    <h2>{selectedGroup.name}</h2>
                    <p className="modal-group-desc">{selectedGroup.description}</p>
                  </div>
                </div>
                <button className="modal-close" onClick={closeModal}>✕</button>
              </div>
              
              <div className="modal-body">
                <div className="users-list">
                  <h3>
                    <span className="users-list-icon">👥</span>
                    Участники группы ({getGroupUsers(selectedGroup.name).length})
                  </h3>
                  {getGroupUsers(selectedGroup.name).length > 0 ? (
                    <div className="users-grid">
                      {getGroupUsers(selectedGroup.name).map((user) => (
                        <div key={user.id} className="user-card">
                          <div className="user-card-avatar">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="user-card-info">
                            <div className="user-card-name">{user.name}</div>
                            <div className="user-card-email">{user.email}</div>
                            {user.phone && (
                              <div className="user-card-phone">{user.phone}</div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-users">
                      <div className="empty-icon">👥</div>
                      <p>В этой группе пока нет участников</p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="modal-footer">
                <button onClick={closeModal} className="btn-close">
                  Закрыть
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GroupsPage;