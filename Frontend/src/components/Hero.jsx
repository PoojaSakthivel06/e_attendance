import { useNavigate } from 'react-router-dom';
import Lottie from 'lottie-react';
import animationData from '../assets/attendance.json';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className='hero hero-bg'>
      {/* Background graphics */}
      <div className='blob blob-1'></div>
      <div className='blob blob-2'></div>
      <div className='pattern'></div>

      {/* Content */}
      <div className='hero-text'>
        <h1>Smart attendance for a smarter campus.</h1>

        <p>
          A smart digital solution that automates attendance management,
          eliminates manual work, and provides instant access to accurate
          records anytime, anywhere.
        </p>

        <div className='hero-buttons'>
          <button
            className='btn primary'
            onClick={() => navigate('/choose-role')}
          >
            Get Started
          </button>
          <button className='btn secondary'>Learn More</button>
        </div>
      </div>

      <div className='hero-animation'>
        <Lottie animationData={animationData} loop className='lottie' />
      </div>
    </section>
  );
};

export default Hero;
