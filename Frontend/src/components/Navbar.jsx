import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const mentor = JSON.parse(localStorage.getItem('mentor'));
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('mentor');
    navigate('/');
  };

  return (
    <nav className='navbar'>
      <div className='nav-left'>
        <h2 className='title'>E-Attendance</h2>
      </div>

      <div className='nav-right'>
        {!mentor ? (
          <>
            <button
              className='btn secondary'
              onClick={() => navigate('/login')}
            >
              Login
            </button>

            <button
              className='btn primary'
              onClick={() => navigate('/choose-role')}
            >
              Sign Up
            </button>
          </>
        ) : (
          <div className='profile-container'>
            <img
              src='https://i.pravatar.cc/40'
              alt='profile'
              className='profile-img'
              onClick={() => setShowMenu(!showMenu)}
            />

            {showMenu && (
              <div className='profile-menu'>
                <button onClick={() => navigate('/my-profile')}>
                  My Profile
                </button>
                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
