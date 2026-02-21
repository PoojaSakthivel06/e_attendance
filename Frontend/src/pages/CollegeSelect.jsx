import { useNavigate, useLocation } from 'react-router-dom';
import './CollegeSelect.css';

const colleges = ['SNSCT', 'SNSCE', 'DRSNRCAS', 'SNSCAHS', 'SNSCPHS'];

export default function CollegeSelect() {
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const mode = params.get('mode') || 'signup';

  const handleClick = college => {
    navigate(`/choose-department?college=${college}&mode=${mode}`);
  };

  return (
    <section className='college-page'>
      <h1>Select College</h1>

      <div className='college-grid'>
        {colleges.map(c => (
          <button
            key={c}
            className='college-card'
            onClick={() => handleClick(c)}
          >
            {c}
          </button>
        ))}
      </div>
    </section>
  );
}
