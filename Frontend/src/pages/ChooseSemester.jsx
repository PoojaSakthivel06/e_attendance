import { useNavigate, useLocation } from 'react-router-dom';
import './ChooseSemester.css';

const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

export default function ChooseSemester() {
  const navigate = useNavigate();
  const location = useLocation();

  const p = new URLSearchParams(location.search);

  const college = p.get('college');
  const dept = p.get('dept');
  const section = p.get('section');
  const mode = p.get('mode');

  const go = semester => {
    if (mode === 'login') {
      navigate(
        `/dashboard?college=${college}&dept=${dept}&section=${section}&semester=${semester}`
      );
    } else {
      navigate(
        `/mentor-setup?college=${college}&dept=${dept}&section=${section}&semester=${semester}`
      );
    }
  };

  return (
    <section className='semester-page'>
      <h1>Select Semester</h1>

      <div className='semester-grid'>
        {semesters.map(s => (
          <button key={s} className='semester-card' onClick={() => go(s)}>
            Semester {s}
          </button>
        ))}
      </div>
    </section>
  );
}
