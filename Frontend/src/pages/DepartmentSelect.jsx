import { useNavigate, useLocation } from 'react-router-dom';
import './DepartmentSelect.css';

const departments = ['CSE', 'IT', 'ECE', 'EEE', 'MECH'];

export default function DepartmentSelect() {
  const navigate = useNavigate();
  const location = useLocation();

  const p = new URLSearchParams(location.search);
  const college = p.get('college');
  const mode = p.get('mode');

  const go = dept => {
    navigate(`/choose-section?college=${college}&dept=${dept}&mode=${mode}`);
  };

  return (
    <section className='department-page'>
      <h1>Select Department</h1>

      <div className='department-grid'>
        {departments.map(d => (
          <button key={d} className='department-card' onClick={() => go(d)}>
            {d}
          </button>
        ))}
      </div>
    </section>
  );
}
