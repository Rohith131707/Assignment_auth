import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation for demo
    navigate('/account-settings');
  };

  return (
    <div className="page-container">
      <div className="mobile-frame">
        <div className="content-card form-card">
          <h2 className="form-title">Signin to your<br />PopX account</h2>
          <p className="form-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              Login
            </button>
          </form>
        </div>

        <div className="bottom-nav">
          <button className="nav-btn" onClick={() => navigate('/create-account')}>
            <span className="nav-icon">←</span>
          </button>
          <span className="page-indicator">3 of 4</span>
          <button className="nav-btn" onClick={() => navigate('/')}>
            <span className="nav-icon">🏠</span>
          </button>
          <button className="nav-btn" onClick={() => navigate('/account-settings')}>
            <span className="nav-icon">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;

