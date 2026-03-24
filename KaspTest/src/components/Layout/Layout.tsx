import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import './Layout.css';

function Layout() {
  return (
    <div className="layout">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          <p>© 2026 Kaspersky Lab. Тестовое задание</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;