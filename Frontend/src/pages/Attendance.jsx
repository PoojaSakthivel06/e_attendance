import { useState, useRef } from 'react';
import './Attendance.css';

const students = [
  { reg: '713523IT001', name: 'Arun Kumar' },
  { reg: '713523IT002', name: 'Priya S' },
  { reg: '713523IT003', name: 'Rahul R' },
  { reg: '713523IT004', name: 'Meena K' },
];

export default function Attendance() {
  const [index, setIndex] = useState(0);
  const [history, setHistory] = useState([]);

  const startPos = useRef(null);

  const current = students[index];

  const handleDown = e => {
    startPos.current = {
      x: e.clientX || e.touches?.[0].clientX,
      y: e.clientY || e.touches?.[0].clientY,
    };
  };

  const handleUp = e => {
    if (!startPos.current) return;

    const endX = e.clientX || e.changedTouches?.[0].clientX;
    const endY = e.clientY || e.changedTouches?.[0].clientY;

    const dx = endX - startPos.current.x;
    const dy = endY - startPos.current.y;

    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (absX < 40 && absY < 40) return;

    let dir;

    if (absX > absY) {
      dir = dx > 0 ? 'right' : 'left';
    } else {
      dir = dy < 0 ? 'up' : 'down';
    }

    swipe(dir);
    startPos.current = null;
  };

  const swipe = dir => {
    if (!current) return;

    const status =
      dir === 'right' ? 'P' : dir === 'left' ? 'A' : dir === 'up' ? 'OD' : 'H';

    console.log('SAVE:', current.reg, status);

    // 🔜 backend save API later

    setHistory(h => [...h, { student: current, status }]);
    setIndex(i => i + 1);
  };

  const undo = () => {
    if (history.length === 0) return;

    const last = history[history.length - 1];
    console.log('UNDO:', last.student.reg);

    // 🔜 backend undo API later

    setHistory(h => h.slice(0, -1));
    setIndex(i => Math.max(0, i - 1));
  };

  if (!current) {
    return (
      <div className='att-page'>
        <h2>Attendance Complete ✅</h2>
        <button className='undo-btn' onClick={undo}>
          Undo
        </button>
      </div>
    );
  }

  return (
    <div className='att-page'>
      <h2>Swipe Attendance</h2>

      <div
        className='student-card'
        onMouseDown={handleDown}
        onMouseUp={handleUp}
        onTouchStart={handleDown}
        onTouchEnd={handleUp}
      >
        <h3>{current.name}</h3>
        <p>{current.reg}</p>

        <div className='swipe-help'>
          👉 Right = Present
          <br />
          👈 Left = Absent
          <br />
          ⬆ OD
          <br />⬇ Hold
        </div>
      </div>

      <button className='undo-btn' onClick={undo}>
        Undo
      </button>
    </div>
  );
}
