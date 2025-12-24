import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AccountSettings.css';

function AccountSettings() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Get user data from localStorage
    const storedData = localStorage.getItem('userData');
    if (storedData) {
      setUserData(JSON.parse(storedData));
    } else {
      // Default data if no user data exists
      setUserData({
        fullName: 'Marry Doe',
        email: 'marry@example.com'
      });
    }
  }, []);

  if (!userData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="page-container">
      <div className="mobile-frame">
        <div className="content-card settings-card">
          <h2 className="settings-title">Account Settings</h2>
          
          <div className="user-profile">
            <div className="profile-avatar">
              <img 
                src="https://ui-avatars.com/api/?name=Marry+Doe&background=7c3aed&color=fff&size=60" 
                alt="Profile"
                className="avatar-img"
              />
              <span className="premium-badge">👑</span>
            </div>
            <div className="profile-info">
              <h3 className="profile-name">{userData.fullName}</h3>
              <p className="profile-status">Premium Account</p>
            </div>
          </div>

          <div className="settings-description">
            <p>
              Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
              Labore Et Dolore Magna Aliquyam Erat.Sed Diam
            </p>
          </div>
        </div>

        <div className="bottom-nav">
          <button className="nav-btn" onClick={() => navigate('/login')}>
            <span className="nav-icon">←</span>
          </button>
          <span className="page-indicator">4 of 4</span>
          <button className="nav-btn" onClick={() => navigate('/')}>
            <span className="nav-icon">🏠</span>
          </button>
          <button className="nav-btn disabled">
            <span className="nav-icon">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default AccountSettings;

