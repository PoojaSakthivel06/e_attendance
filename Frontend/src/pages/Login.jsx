import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = e => {
    e.preventDefault();

    // 🔜 replace with backend validation later
    if (!email || !password) return;

    // go into choose flow in LOGIN MODE
    navigate('/choose-college?mode=login');
  };

  return (
    <section className='login-page login-bg'>
      <form className='login-card' onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          className='login-input'
          placeholder='Email'
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          className='login-input'
          type='password'
          placeholder='Password'
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className='login-btn'>Login</button>
      </form>
    </section>
  );
};

export default Login;
