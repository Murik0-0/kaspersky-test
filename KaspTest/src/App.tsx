import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import WelcomePage from './pages/WelcomePage/WelcomePage';
import UsersPage from './pages/UsersPage/UsersPage';
import GroupsPage from './pages/GroupsPage/GroupsPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<WelcomePage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="groups" element={<GroupsPage />} />
      </Route>
    </Routes>
  );
}

export default App;