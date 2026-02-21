import { useNavigate } from 'react-router-dom';
// optional animation
import './RoleSelect.css';

const RoleSelect = () => {
  const navigate = useNavigate();

  return (
    <section className='role hero-bg'>
      {/* background theme elements */}
      <div className='blob blob-1'></div>
      <div className='blob blob-2'></div>
      <div className='pattern'></div>

      <div className='role-container'>
        <div className='role-text'>
          <h1>Choose Your Role</h1>
          <p>
            Select how you want to continue in the smart attendance platform.
          </p>

          <div className='role-buttons'>
            <button
              className='btn primary'
              onClick={() => navigate('/choose-college')}
            >
              Mentor
            </button>

            <button
              className='btn secondary'
              onClick={() => navigate('/course-signup')}
            >
              Course Staff
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoleSelect;
