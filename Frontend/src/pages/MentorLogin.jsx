import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import './MentorLogin.css';

const MentorLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = e => {
    e.preventDefault();

    const mentors = JSON.parse(localStorage.getItem('mentors')) || [];

    const found = mentors.find(
      m => m.email === email && m.password === password
    );

    if (!found) {
      setError('Invalid credentials');
      return;
    }

    localStorage.setItem('mentor', JSON.stringify(found));
    navigate('/dashboard');
  };

  return (
    <section className='login-page login-bg'>
      <div className='login-header'>
        <h1>Mentor Login</h1>
      </div>

      <form className='login-card' onSubmit={handleLogin}>
        <label className='login-label'>
          Email
          <input
            className='login-input'
            type='email'
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </label>

        <label className='login-label'>
          Password
          <div className='password-wrapper'>
            <input
              className='login-input'
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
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

        {error && <div className='login-error'>{error}</div>}

        <button className='login-btn' type='submit'>
          Login
        </button>
      </form>
    </section>
  );
};

export default MentorLogin;
