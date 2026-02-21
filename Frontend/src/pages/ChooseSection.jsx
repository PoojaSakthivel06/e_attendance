import { useNavigate, useLocation } from 'react-router-dom';
import './ChooseSection.css';

const sections = ['A', 'B', 'C', 'D'];

export default function ChooseSection() {
  const navigate = useNavigate();
  const location = useLocation();

  const p = new URLSearchParams(location.search);
  const college = p.get('college');
  const dept = p.get('dept');
  const mode = p.get('mode');

  const go = section => {
    navigate(
      `/choose-semester?college=${college}&dept=${dept}&section=${section}&mode=${mode}`
    );
  };

  return (
    <section className='section-page'>
      <h1>Select Section</h1>

      <div className='section-grid'>
        {sections.map(s => (
          <button key={s} className='section-card' onClick={() => go(s)}>
            Section {s}
          </button>
        ))}
      </div>
    </section>
  );
}
