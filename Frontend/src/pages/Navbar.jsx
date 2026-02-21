import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const mentor = JSON.parse(localStorage.getItem('mentor'));

  const handleLogout = () => {
    localStorage.removeItem('mentor');
    navigate('/');
  };

  if (!mentor) return null;

  return (
    <nav className='navbar'>
      <div className='nav-left'>E-Attendance</div>

      <div className='nav-center'>
        <button onClick={() => navigate('/dashboard')}>Profile</button>
        <button onClick={() => navigate('/view-attendance')}>
          View Attendance
        </button>
        <button onClick={() => navigate('/analytics')}>View Analytics</button>
      </div>

      <div className='nav-right'>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
