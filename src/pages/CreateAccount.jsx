import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateAccount.css';

function CreateAccount() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: 'Marry Doe',
    phoneNumber: '1234567890',
    email: 'marry@example.com',
    password: '********',
    companyName: '',
    isAgency: 'no'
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
    // Store user data in localStorage for demo purposes
    localStorage.setItem('userData', JSON.stringify(formData));
    navigate('/account-settings');
  };

  return (
    <div className="page-container">
      <div className="mobile-frame">
        <div className="content-card form-card">
          <h2 className="form-title">Create your<br />PopX account</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullName">Full Name*</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Marry Doe"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone number*</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="1234567890"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email address*</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="marry@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password*</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="********"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="companyName">Company name</label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Company Name"
              />
            </div>

            <div className="form-group radio-group">
              <label>Are you an Agency?*</label>
              <div className="radio-options">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="isAgency"
                    value="yes"
                    checked={formData.isAgency === 'yes'}
                    onChange={handleChange}
                  />
                  <span>Yes</span>
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="isAgency"
                    value="no"
                    checked={formData.isAgency === 'no'}
                    onChange={handleChange}
                  />
                  <span>No</span>
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              Create Account
            </button>
          </form>
        </div>

        <div className="bottom-nav">
          <button className="nav-btn" onClick={() => navigate('/')}>
            <span className="nav-icon">←</span>
          </button>
          <span className="page-indicator">2 of 4</span>
          <button className="nav-btn" onClick={() => navigate('/')}>
            <span className="nav-icon">🏠</span>
          </button>
          <button className="nav-btn" onClick={() => navigate('/login')}>
            <span className="nav-icon">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateAccount;

