import { useState, useMemo, useCallback, useEffect } from 'react';
import type { User, SortField, SortOrder } from '../../types';
import './UsersPage.css';

function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [animateIn, setAnimateIn] = useState(false);
  const [newUser, setNewUser] = useState<Partial<User>>({
    name: '',
    email: '',
    group: '',
    phone: ''
  });
  
  const [errors, setErrors] = useState({
    name: '',
    email: ''
  });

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

  const validateEmail = (email: string): boolean => {
    if (!email) return false;
    const hasAtSymbol = email.includes('@');
    const hasDot = email.includes('.');
    const atIndex = email.indexOf('@');
    const dotIndex = email.lastIndexOf('.');
    
    const isValid = hasAtSymbol && 
                    hasDot && 
                    atIndex > 0 && 
                    atIndex < email.length - 1 &&
                    dotIndex > atIndex + 1 &&
                    dotIndex < email.length - 1;
    
    return isValid;
  };

  const validateName = (name: string): boolean => {
    return name.trim().length >= 2;
  };

  const isEmailValid = validateEmail(newUser.email || '');
  const isNameValid = validateName(newUser.name || '');

  const handleAddUser = useCallback(async () => {

    const newErrors = {
      name: '',
      email: ''
    };

    if (!newUser.name || !validateName(newUser.name)) {
      newErrors.name = 'Имя должно содержать минимум 2 символа';
    }

    if (!newUser.email) {
      newErrors.email = 'Email обязателен';
    } else if (!validateEmail(newUser.email)) {
      newErrors.email = 'Введите корректный email (должен содержать @ и .)';
    }

    setErrors(newErrors);

    if (newErrors.name || newErrors.email) {
      return; 
    }

    const userToAdd = {
      name: newUser.name,
      email: newUser.email,
      group: newUser.group || 'Без группы',
      phone: newUser.phone || ''
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userToAdd),
      });

      if (!response.ok) throw new Error('Ошибка добавления');
      
      const addedUser = await response.json();
      setUsers(prev => [...prev, addedUser]);
      setNewUser({ name: '', email: '', group: '', phone: '' });
      setErrors({ name: '', email: '' });
      setShowAddForm(false);
    } catch (err) {
      alert('Ошибка при добавлении пользователя');
      console.error(err);
    }
  }, [newUser]);

  const handleDelete = useCallback(async (id: number) => {
    if (!confirm('Вы уверены, что хотите удалить этого пользователя?')) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Ошибка удаления');
      
      setUsers(prev => prev.filter(user => user.id !== id));
    } catch (err) {
      alert('Ошибка при удалении пользователя');
      console.error(err);
    }
  }, []);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewUser({...newUser, email: value});
    
    if (value && !validateEmail(value)) {
      setErrors(prev => ({ ...prev, email: 'Введите корректный email (должен содержать @ и .)' }));
    } else if (!value) {
      setErrors(prev => ({ ...prev, email: '' }));
    } else {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewUser({...newUser, name: value});
    
    if (value && value.trim().length < 2) {
      setErrors(prev => ({ ...prev, name: 'Имя должно содержать минимум 2 символа' }));
    } else if (!value) {
      setErrors(prev => ({ ...prev, name: '' }));
    } else {
      setErrors(prev => ({ ...prev, name: '' }));
    }
  };

  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;
    
    const term = searchTerm.toLowerCase();
    return users.filter(user => 
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.group.toLowerCase().includes(term) ||
      user.phone.includes(term)
    );
  }, [users, searchTerm]);

  const sortedUsers = useMemo(() => {
    const sorted = [...filteredUsers];
    
    sorted.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (sortField === 'name' || sortField === 'email' || sortField === 'group') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
    
    return sorted;
  }, [filteredUsers, sortField, sortOrder]);

  const handleSort = useCallback((field: SortField) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  }, [sortField]);

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return '↕️';
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  const getGroupColor = (group: string) => {
    const colors: { [key: string]: string } = {
      'Руководство': '#ff6b6b',
      'Бухгалтерия': '#4ecdc4',
      'Разработка': '#45b7d1',
      'Отдел кадров': '#96ceb4',
      'Маркетинг': '#feca57',
      'Без группы': '#95a5a6'
    };
    return colors[group] || '#00a95c';
  };

  if (loading) {
    return (
      <div className="users-page">
        <div className="container">
          <div className="loading-spinner">Загрузка пользователей...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="users-page">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`users-page ${animateIn ? 'animate-in' : ''}`}>
      <div className="users-bg-pattern"></div>
      
      <div className="container">
        <div className="users-header">
          <div className="header-content">
            <h1 className="page-title">
              <span className="title-icon">👥</span>
              Управление пользователями
            </h1>
            <p className="page-subtitle">
              Всего сотрудников: <span className="count">{users.length}</span>
            </p>
          </div>
          <button className="btn-add" onClick={() => setShowAddForm(true)}>
            <span className="btn-icon">+</span>
            Добавить пользователя
          </button>
        </div>

        <div className="search-panel">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Поиск по имени, email, группе или телефону..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button className="search-clear" onClick={() => setSearchTerm('')}>
                ✕
              </button>
            )}
          </div>
          <div className="search-stats">
            <span className="stats-badge">
              Найдено: {sortedUsers.length} из {users.length}
            </span>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} className="sortable">
                  <span>Имя</span>
                  <span className="sort-icon">{getSortIcon('name')}</span>
                </th>
                <th onClick={() => handleSort('email')} className="sortable">
                  <span>Email</span>
                  <span className="sort-icon">{getSortIcon('email')}</span>
                </th>
                <th onClick={() => handleSort('group')} className="sortable">
                  <span>Группа</span>
                  <span className="sort-icon">{getSortIcon('group')}</span>
                </th>
                <th onClick={() => handleSort('phone')} className="sortable">
                  <span>Телефон</span>
                  <span className="sort-icon">{getSortIcon('phone')}</span>
                </th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {sortedUsers.map((user, index) => (
                <tr 
                  key={user.id} 
                  className="user-row"
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => setSelectedUser(user)}
                >
                  <td className="user-name-cell">
                    <div className="user-avatar">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="user-name">{user.name}</span>
                  </td>
                  <td className="user-email">{user.email}</td>
                  <td>
                    <span 
                      className="group-badge"
                      style={{ background: `${getGroupColor(user.group)}20`, color: getGroupColor(user.group) }}
                    >
                      {user.group || 'Без группы'}
                    </span>
                  </td>
                  <td className="user-phone">{user.phone || '—'}</td>
                  <td>
                    <button 
                      className="btn-delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(user.id);
                      }}
                      title="Удалить пользователя"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {sortedUsers.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>Ничего не найдено</h3>
              <p>Попробуйте изменить параметры поиска</p>
            </div>
          )}
        </div>

        {showAddForm && (
          <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>
                  <span className="modal-icon">➕</span>
                  Добавить пользователя
                </h2>
                <button className="modal-close" onClick={() => setShowAddForm(false)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label>Имя *</label>
                  <input
                    type="text"
                    value={newUser.name}
                    onChange={handleNameChange}
                    placeholder="Введите имя (минимум 2 символа)"
                    autoFocus
                    className={errors.name ? 'input-error' : ''}
                  />
                  {errors.name && <span className="error-message-text">{errors.name}</span>}
                </div>
                
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={handleEmailChange}
                    placeholder="example@mail.ru"
                    className={errors.email ? 'input-error' : ''}
                  />
                  {errors.email && <span className="error-message-text">{errors.email}</span>}
                </div>
                
                <div className="form-group">
                  <label>Группа</label>
                  <div className="radio-cards">
                    <label className={`radio-card ${newUser.group === 'Руководство' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="group"
                        value="Руководство"
                        checked={newUser.group === 'Руководство'}
                        onChange={(e) => setNewUser({...newUser, group: e.target.value})}
                      />
                      <div className="radio-card-content">
                        <span className="radio-icon">👔</span>
                        <span className="radio-label">Руководство</span>
                      </div>
                    </label>
                    
                    <label className={`radio-card ${newUser.group === 'Бухгалтерия' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="group"
                        value="Бухгалтерия"
                        checked={newUser.group === 'Бухгалтерия'}
                        onChange={(e) => setNewUser({...newUser, group: e.target.value})}
                      />
                      <div className="radio-card-content">
                        <span className="radio-icon">💰</span>
                        <span className="radio-label">Бухгалтерия</span>
                      </div>
                    </label>
                    
                    <label className={`radio-card ${newUser.group === 'Разработка' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="group"
                        value="Разработка"
                        checked={newUser.group === 'Разработка'}
                        onChange={(e) => setNewUser({...newUser, group: e.target.value})}
                      />
                      <div className="radio-card-content">
                        <span className="radio-icon">💻</span>
                        <span className="radio-label">Разработка</span>
                      </div>
                    </label>
                    
                    <label className={`radio-card ${newUser.group === 'Отдел кадров' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="group"
                        value="Отдел кадров"
                        checked={newUser.group === 'Отдел кадров'}
                        onChange={(e) => setNewUser({...newUser, group: e.target.value})}
                      />
                      <div className="radio-card-content">
                        <span className="radio-icon">📋</span>
                        <span className="radio-label">Отдел кадров</span>
                      </div>
                    </label>
                    
                    <label className={`radio-card ${newUser.group === 'Маркетинг' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="group"
                        value="Маркетинг"
                        checked={newUser.group === 'Маркетинг'}
                        onChange={(e) => setNewUser({...newUser, group: e.target.value})}
                      />
                      <div className="radio-card-content">
                        <span className="radio-icon">📢</span>
                        <span className="radio-label">Маркетинг</span>
                      </div>
                    </label>
                    
                    <label className={`radio-card ${newUser.group === 'Без группы' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="group"
                        value="Без группы"
                        checked={newUser.group === 'Без группы'}
                        onChange={(e) => setNewUser({...newUser, group: e.target.value})}
                      />
                      <div className="radio-card-content">
                        <span className="radio-icon">👤</span>
                        <span className="radio-label">Без группы</span>
                      </div>
                    </label>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Телефон</label>
                  <input
                    type="text"
                    value={newUser.phone}
                    onChange={(e) => setNewUser({...newUser, phone: e.target.value})}
                    placeholder="Введите телефон"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn-cancel" onClick={() => {
                  setShowAddForm(false);
                  setErrors({ name: '', email: '' });
                  setNewUser({ name: '', email: '', group: '', phone: '' });
                }}>
                  Отмена
                </button>
                <button className="btn-submit" onClick={handleAddUser}>
                  Добавить
                </button>
              </div>
            </div>
          </div>
        )}

        {selectedUser && (
          <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
            <div className="modal-content user-detail-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Информация о пользователе</h2>
                <button className="modal-close" onClick={() => setSelectedUser(null)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="user-detail-avatar">
                  {selectedUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="user-detail-info">
                  <div className="detail-row">
                    <span className="detail-label">Имя:</span>
                    <span className="detail-value">{selectedUser.name}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">{selectedUser.email}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Группа:</span>
                    <span className="detail-value">{selectedUser.group || 'Без группы'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Телефон:</span>
                    <span className="detail-value">{selectedUser.phone || 'Не указан'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default UsersPage;