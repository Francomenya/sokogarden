import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../Styling/Signup.css';

const Signup = () => {
  // Form fields
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Feedback states
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');
    setError('');

    try {
      // Flask reads request.form, so send FormData
      const data = new FormData();
      data.append('username', username);
      data.append('email', email);
      data.append('phone', phone);
      data.append('password', password);

      const response = await axios.post(
        'https://francisomenya.alwaysdata.net/api/signup',
        data
      );

      setSuccess(response.data.message);
      setUsername('');
      setEmail('');
      setPhone('');
      setPassword('');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h3 className="signup-title">Create your account</h3>
        <p className="signup-subtitle">Join SokoGarden to start shopping</p>

        {success && <div className="signup-msg success">{success}</div>}
        {error && <div className="signup-msg error">{error}</div>}

        <form onSubmit={submit}>
          <input
            type="text"
            className="form-control mb-3 signup-input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="email"
            className="form-control mb-3 signup-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="tel"
            className="form-control mb-3 signup-input"
            placeholder="Phone (e.g. 2547XXXXXXXX)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <input
            type="password"
            className="form-control mb-4 signup-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn signup-btn w-100" disabled={loading}>
            {loading && <span className="signup-spinner"></span>}
            {loading ? 'Signing up...' : 'Sign up'}
          </button>
        </form>

        <p className="signup-footer">
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;