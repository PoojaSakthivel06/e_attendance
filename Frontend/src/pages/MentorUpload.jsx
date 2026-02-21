import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MentorUpload = () => {
  const navigate = useNavigate();

  const mentor = JSON.parse(localStorage.getItem('mentor'));

  const [studentsPdf, setStudentsPdf] = useState(null);
  const [timetablePdf, setTimetablePdf] = useState(null);
  const [excelFile, setExcelFile] = useState(null);

  const currentAssignment =
    mentor?.assignments?.[mentor.assignments.length - 1];

  // ✅ Redirect safely if no mentor
  useEffect(() => {
    if (!mentor) {
      navigate('/mentor-login');
    }
  }, [mentor, navigate]);

  // ✅ Redirect if already uploaded
  useEffect(() => {
    if (currentAssignment?.uploaded) {
      alert('Setup already completed!');
      navigate('/dashboard'); // ✅ consistent route
    }
  }, [currentAssignment, navigate]);

  const handleUpload = () => {
    if (!studentsPdf || !timetablePdf || !excelFile) {
      alert('All files required.');
      return;
    }

    const updatedAssignment = {
      ...currentAssignment,
      uploaded: true,
      studentsFile: studentsPdf.name,
      timetableFile: timetablePdf.name,
      excelFile: excelFile.name,
    };

    const updatedAssignments = mentor.assignments.map(a =>
      a.id === currentAssignment.id ? updatedAssignment : a
    );

    const updatedMentor = {
      ...mentor,
      assignments: updatedAssignments,
    };

    localStorage.setItem('mentor', JSON.stringify(updatedMentor));

    const mentors = JSON.parse(localStorage.getItem('mentors')) || [];

    const updatedMentors = mentors.map(m =>
      m.id === mentor.id ? updatedMentor : m
    );

    localStorage.setItem('mentors', JSON.stringify(updatedMentors));

    navigate('/dashboard'); // ✅ go to dashboard after setup
  };

  if (!mentor || !currentAssignment) return null;

  return (
    <div className='upload-container'>
      <h1>Complete Setup</h1>

      <input
        type='file'
        accept='application/pdf'
        onChange={e => setStudentsPdf(e.target.files[0])}
      />

      <input
        type='file'
        accept='application/pdf'
        onChange={e => setTimetablePdf(e.target.files[0])}
      />

      <input
        type='.xlsx,.xls,.csv'
        accept='.xlsx,.xls,.csv'
        onChange={e => setExcelFile(e.target.files[0])}
      />

      <button onClick={handleUpload}>Complete Setup</button>
    </div>
  );
};

export default MentorUpload;
