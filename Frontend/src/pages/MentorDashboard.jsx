import { useNavigate } from 'react-router-dom';
import './MentorDashboard.css';

const MentorDashboard = () => {
  const navigate = useNavigate();
  const mentor = JSON.parse(localStorage.getItem('mentor'));

  return (
    <section className='dashboard-page'>
      <h1>Welcome, {mentor.email}</h1>

      <button onClick={() => navigate('/attendance-session')}>
        Start Attendance
      </button>
    </section>
  );
};

export default MentorDashboard;
