import { useLocation, useNavigate } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const p = new URLSearchParams(location.search);

  const viewAttendance = async () => {
    try {
      const res = await fetch(
        'http://localhost/e-attendance/export-attendance.php'
      );
      const data = await res.json();

      if (data.status === 'success') {
        window.open(data.file, '_blank');
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert('Server error');
    }
  };

  const downloadAttendance = async () => {
    try {
      const res = await fetch(
        'http://localhost/e-attendance/export-attendance.php'
      );
      const data = await res.json();

      if (data.status === 'success') {
        const link = document.createElement('a');
        link.href = data.file;
        link.download = 'attendance.xlsx';
        link.click();
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert('Server error');
    }
  };

  return (
    <div className='dash-page'>
      <div className='dash-top'>
        <div>
          {p.get('college')} | {p.get('dept')} | {p.get('section')} | Sem{' '}
          {p.get('semester')}
        </div>

        <button className='logout-btn' onClick={() => navigate('/')}>
          Logout
        </button>
      </div>

      <div className='dash-actions'>
        <button className='primary-btn' onClick={() => navigate('/attendance')}>
          Start Attendance
        </button>

        <button className='secondary-btn' onClick={viewAttendance}>
          View Attendance
        </button>

        <button className='secondary-btn' onClick={downloadAttendance}>
          Export Attendance
        </button>

        <button
          className='secondary-btn'
          onClick={() => navigate('/mentor-setup')}
        >
          Upload Details
        </button>
      </div>
    </div>
  );
}
