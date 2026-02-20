import React, { useEffect, useState } from 'react';
import './App.css';
import userService from './services/userService';
import UserList from './components/UserList';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await userService.getUsers();
        setUsers(response.data.data);
      } catch (err) {
        setError('Failed to fetch users. Is the backend running?');
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>User Management Dashboard</h1>
      </header>
      <main>
        {loading && <p>Loading users...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {!loading && !error && <UserList users={users} />}
      </main>
    </div>
  );
}

export default App;
