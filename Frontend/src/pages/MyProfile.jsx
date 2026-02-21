import { useNavigate } from 'react-router-dom';
import './MyProfile.css';

const MyProfile = () => {
  const navigate = useNavigate();
  const mentor = JSON.parse(localStorage.getItem('mentor'));

  if (!mentor) {
    return (
      <section className='profile-page'>
        <h2>Please login first.</h2>
      </section>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem('mentor');
    navigate('/');
  };

  return (
    <section className='profile-page profile-bg'>
      <div className='profile-blob blob-1'></div>
      <div className='profile-blob blob-2'></div>

      <div className='profile-card'>
        <img
          src='https://i.pravatar.cc/100'
          alt='Profile'
          className='profile-avatar'
        />

        <h2>{mentor.email}</h2>

        <div className='profile-info'>
          <p>
            <strong>Department:</strong> {mentor.department}
          </p>
          <p>
            <strong>College:</strong> {mentor.college}
          </p>
        </div>

        <button className='logout-btn' onClick={handleLogout}>
          Logout
        </button>
      </div>
    </section>
  );
};

export default MyProfile;
