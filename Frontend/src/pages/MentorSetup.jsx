import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import './MentorSetup.css';

const MentorSetup = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const college = params.get('college');
  const dept = params.get('dept');
  const section = params.get('section');
  const semester = params.get('semester');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const [studentsPdf, setStudentsPdf] = useState(null);
  const [timetablePdf, setTimetablePdf] = useState(null);
  const [excelFile, setExcelFile] = useState(null);

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirm) {
      setError('All signup fields required');
      return;
    }

    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }

    if (!studentsPdf || !timetablePdf || !excelFile) {
      setError('All files must be uploaded');
      return;
    }

    console.log({
      name,
      email,
      college,
      dept,
      section,
      semester,
    });

    navigate('/dashboard');
  };

  return (
    <section className='signup-page signup-bg'>
      {/* same blobs as your theme */}
      <div className='signup-blob blob-1'></div>
      <div className='signup-blob blob-2'></div>

      <div className='signup-header'>
        <h1>Mentor Setup</h1>
        <p>
          {college} | {dept} | Sec {section} | Sem {semester}
        </p>
      </div>

      <form className='signup-card' onSubmit={handleSubmit}>
        {/* Name */}
        <label className='signup-label'>
          Full Name
          <input
            className='signup-input'
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </label>

        {/* Email */}
        <label className='signup-label'>
          Organization Email
          <input
            className='signup-input'
            type='email'
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </label>

        {/* Password */}
        <label className='signup-label'>
          Password
          <div className='password-wrapper'>
            <input
              className='signup-input'
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <button
              type='button'
              className='password-toggle'
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </label>

        {/* Confirm */}
        <label className='signup-label'>
          Confirm Password
          <div className='password-wrapper'>
            <input
              className='signup-input'
              type={showConfirm ? 'text' : 'password'}
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
            />
            <button
              type='button'
              className='password-toggle'
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </label>

        {/* Uploads */}
        <label className='signup-label'>
          Students List PDF
          <input
            className='signup-input'
            type='file'
            accept='application/pdf'
            onChange={e => setStudentsPdf(e.target.files[0])}
          />
        </label>

        <label className='signup-label'>
          Timetable PDF
          <input
            className='signup-input'
            type='file'
            accept='application/pdf'
            onChange={e => setTimetablePdf(e.target.files[0])}
          />
        </label>

        <label className='signup-label'>
          Excel File
          <input
            className='signup-input'
            type='file'
            accept='.xlsx,.xls,.csv'
            onChange={e => setExcelFile(e.target.files[0])}
          />
        </label>

        {error && <div className='signup-error'>{error}</div>}

        <button className='signup-btn' type='submit'>
          Finish Setup
        </button>
      </form>
    </section>
  );
};

export default MentorSetup;
