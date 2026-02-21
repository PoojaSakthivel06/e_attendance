import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import './MentorSignup.css';

const CourseSignup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = async e => {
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

    try {
      const token = localStorage.getItem('token');

      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('password', password);
      formData.append('college', college);
      formData.append('department', dept);
      formData.append('section', section);
      formData.append('semester', semester);

      formData.append('students_pdf', studentsPdf);
      formData.append('timetable_pdf', timetablePdf);
      formData.append('excel_file', excelFile);

      const response = await fetch(
        'http://127.0.0.1:8000/api/classes/create/',
        {
          method: 'POST',
          headers: {
            Authorization: `Token ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Something went wrong');
        return;
      }

      // ✅ Redirect to class dashboard
      navigate(`/dashboard/${data.class_id}`);
    } catch (err) {
      setError('Server error');
    }
  };
  return (
    <section className='signup-page signup-bg'>
      <div className='signup-blob blob-1'></div>
      <div className='signup-blob blob-2'></div>

      <div className='signup-header'>
        <h1>Course Admin Signup</h1>
        <p>Create your course management account</p>
      </div>

      <form className='signup-card' onSubmit={handleSubmit}>
        {/* NAME */}
        <label className='signup-label'>
          Full Name
          <input
            className='signup-input'
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </label>

        {/* ORG EMAIL */}
        <label className='signup-label'>
          Organization Email
          <input
            className='signup-input'
            type='email'
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </label>

        {/* PASSWORD */}
        <label className='signup-label'>
          Password
          <div className='password-wrapper'>
            <input
              className='signup-input'
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <button
              type='button'
              className='password-toggle'
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </label>

        {/* CONFIRM */}
        <label className='signup-label'>
          Confirm Password
          <div className='password-wrapper'>
            <input
              className='signup-input'
              type={showConfirm ? 'text' : 'password'}
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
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

        {error && <div className='signup-error'>{error}</div>}

        <button className='signup-btn' type='submit' disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Sign Up'}
        </button>
      </form>
    </section>
  );
};

export default CourseSignup;
