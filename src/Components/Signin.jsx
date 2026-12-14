import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import '../Styling/Signin.css';

const Signin = () => {
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Feedback states
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');
    setError('');

    try {
      // Flask reads request.form, so send FormData
      const data = new FormData();
      data.append('email', email);
      data.append('password', password);

      const response = await axios.post(
        'https://francisomenya.alwaysdata.net/api/signin',
        data
      );

      if (response.data.user) {
        // Save the signed-in user so other components can use it
        localStorage.setItem('user', JSON.stringify(response.data.user));
        setSuccess(response.data.message);

        // Give the success message a moment, then go to the products page
        setTimeout(() => navigate('/'), 1200);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      // A 401 from Flask lands here, with its message in err.response.data
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-page">
      <div className="signin-card">
        <h3 className="signin-title">Welcome back</h3>
        <p className="signin-subtitle">Sign in to your SokoGarden account</p>

        {success && <div className="signin-msg success">{success}</div>}
        {error && <div className="signin-msg error">{error}</div>}

        <form onSubmit={submit}>
          <input
            type="email"
            className="form-control mb-3 signin-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            className="form-control mb-4 signin-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn signin-btn w-100" disabled={loading}>
            {loading && <span className="signin-spinner"></span>}
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="signin-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Signin;