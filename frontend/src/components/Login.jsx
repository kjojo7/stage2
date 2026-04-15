import { useState } from 'react';
import { loginUser, registerUser } from '../api/auth';
import './Login.css';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!username || !password) {
      setError('Username and password are required');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      let result;
      if (isRegister) {
        result = await registerUser(username, password);
        setError(null);
        setUsername('');
        setPassword('');
        setIsRegister(false);
        // Switch to login mode after registration
        alert('Registration successful! Please login now.');
      } else {
        result = await loginUser(username, password);
        onLoginSuccess(result.user);
      }
    } catch (err) {
      setError(isRegister ? 'Registration failed' : 'Login failed. Check credentials.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>CRPMS System</h1>
        <p>Services Management</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              disabled={isLoading}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-login"
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : (isRegister ? 'Register' : 'Login')}
          </button>
        </form>

        <div className="toggle-form">
          <p>
            {isRegister ? 'Already have an account? ' : 'Don\'t have an account? '}
            <button
              type="button"
              className="link-btn"
              onClick={() => {
                setIsRegister(!isRegister);
                setError(null);
              }}
            >
              {isRegister ? 'Login' : 'Register'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
