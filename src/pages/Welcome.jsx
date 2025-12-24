import { useNavigate } from 'react-router-dom';
import './Welcome.css';

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="mobile-frame">
        <div className="content-card welcome-card">
          <h1 className="welcome-title">Welcome to PopX</h1>
          <p className="welcome-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          
          <div className="button-group">
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/create-account')}
            >
              Create Account
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => navigate('/login')}
            >
              Already Registered? Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;

