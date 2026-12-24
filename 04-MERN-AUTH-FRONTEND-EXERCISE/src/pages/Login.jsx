
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const message = location.state?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password.trim()) {
      setError('Please enter email and password.');
      return;
    }

    try {
      await login({
        email: normalizedEmail,
        password
      });

      navigate('/dashboard', { replace: true });
    } catch (err) {
      const status = err.response?.status;
      const serverMessage = err.response?.data?.message;

      if (!err.response) {
        setError('Cannot reach the server. Please try again.');
      } else if (status === 404) {
        setError('User not found. Please register first.');
      } else if (status === 401) {
        setError('Incorrect password. Please try again.');
      } else if (status === 400) {
        setError(serverMessage || 'Email and password are required.');
      } else {
        setError(serverMessage || 'Login failed. Please try again.');
      }
    }
  };

  return (
    <div className="auth-container">
      <h1>Login</h1>

      {message && <p className="success">{message}</p>}
      {error && <p className="error" role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;
