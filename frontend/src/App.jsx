import { useState } from 'react';
import Login from './components/Login';
import Chat from './components/Chat';

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      {!user ? (
        <Login onLogin={(userData) => setUser(userData)} />
      ) : (
        <Chat user={user} onLogout={() => setUser(null)} />
      )}
    </div>
  );
}