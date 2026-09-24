import { useState } from "react";
import axios from 'axios';

// Backend url. Choose either from .env or default (localhost:5000)
const API_URL = 'http://localhost:5000'

// Whole login
export default function Login({onLogin}) {
    const [isRegister, setIsRegister] = useState(false);
    const [formData, setFormData] = useState({username: '', email: '', password: ''});
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';

        try {
            const response = await axios.post(`${API_URL}${endpoint}`, formData);
            onLogin(response.data);
        } catch (error) {
            setError(error.response?.data?.message || 'Error handling the submit');
        }
    };

    return(
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>{isRegister ? 'New account' : 'Login'}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        {isRegister && (
          <div style={{ marginBottom: '10px' }}>
            <label>Username:</label>
            <input
              type="text"
              required
              style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            />
          </div>
        )}

        <div style={{ marginBottom: '10px' }}>
          <label>Email:</label>
          <input
            type="email"
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Password:</label>
          <input
            type="password"
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>

        <button type="submit" style={{ width: '100%', padding: '10px', cursor: 'pointer' }}>
          {isRegister ? 'Register' : 'Enter chat'}
        </button>
      </form>

      <button
        onClick={() => setIsRegister(!isRegister)}
        style={{ marginTop: '15px', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
      >
        {isRegister ? 'Already have an account? Login' : 'New member? Register'}
      </button>
    </div>
  );
    
};