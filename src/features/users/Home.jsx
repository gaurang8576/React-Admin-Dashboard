import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar   from '../../components/layout/Navbar/Navbar';
import UserMenu from '../../components/ui/UserMenu/UserMenu';
import UserList from './components/UserList/UserList';
import { getAllUsers } from '../../services/userService';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true); setError('');
      const token = localStorage.getItem('token');
      const { ok, data } = await getAllUsers(token);
      if (ok) setUsersList(data.data || data);
      else setError('Failed to fetch users');
    } catch { setError('Something went wrong'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, []);


  return (
    <div className="home-page">
      <Navbar title="Dashboard">
        <UserMenu />
      </Navbar>
      <div className="home-content">
        {error   && <p className="home-error">{error}</p>}
        {loading ? <p className="home-loading">Loading users...</p> : <UserList usersList={usersList} />}
      </div>
    </div>
  );
};

export default Home;
