import { useState, useRef } from 'react';
import './AttendanceSession.css';

const sampleStudents = [
  { reg: '101', name: 'Arun Kumar' },
  { reg: '102', name: 'Priya Devi' },
  { reg: '103', name: 'Rahul S' },
  { reg: '104', name: 'Meena R' },
];

const AttendanceSession = () => {
  const [students] = useState(sampleStudents);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState({});
  const cardRef = useRef(null);

  const handleSwipe = direction => {
    const student = students[index];
    if (!student) return;

    let status = '';

    if (direction === 'right') status = 'Present';
    if (direction === 'left') status = 'Absent';
    if (direction === 'up') status = 'OD';
    if (direction === 'down') status = 'On Hold';

    setResults(prev => ({
      ...prev,
      [student.reg]: status,
    }));

    setIndex(prev => prev + 1);
  };

  const handleDragEnd = e => {
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (dx > 100) handleSwipe('right');
    else if (dx < -100) handleSwipe('left');
    else if (dy < -100) handleSwipe('up');
    else if (dy > 100) handleSwipe('down');
  };

  let startX = 0;
  let startY = 0;

  const handleDragStart = e => {
    startX = e.clientX;
    startY = e.clientY;
  };

  const undo = () => {
    if (index > 0) {
      setIndex(prev => prev - 1);
    }
  };

  const student = students[index];

  return (
    <section className='attendance-page attendance-bg'>
      <div className='attendance-blob blob-1'></div>
      <div className='attendance-blob blob-2'></div>

      <div className='attendance-header'>
        <h1>Start Attendance</h1>
        <p>Swipe the card to mark status</p>
      </div>

      {student ? (
        <div className='card-wrapper'>
          <div
            className='student-card'
            ref={cardRef}
            draggable
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <h2>{student.name}</h2>
            <p>Reg No: {student.reg}</p>

            <div className='swipe-guide'>
              <span className='right'>→ Present</span>
              <span className='left'>← Absent</span>
              <span className='up'>↑ OD</span>
              <span className='down'>↓ On Hold</span>
            </div>
          </div>
        </div>
      ) : (
        <h2>Attendance Completed ✅</h2>
      )}

      <div className='attendance-controls'>
        <button className='undo-btn' onClick={undo}>
          Undo
        </button>
      </div>
    </section>
  );
};

export default AttendanceSession;
