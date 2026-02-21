import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import CollegeSelect from './pages/CollegeSelect';
import DepartmentSelect from './pages/DepartmentSelect';
import MentorSetup from './pages/MentorSetup';
import ChooseSemester from './pages/ChooseSemester';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import ChooseSection from './pages/ChooseSection';
import RoleSelect from './pages/RoleSelect';
import CourseSignup from './pages/MentorSignup';
import Login from './pages/Login';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/choose-college' element={<CollegeSelect />} />
        <Route path='/choose-department' element={<DepartmentSelect />} />
        <Route path='/mentor-setup' element={<MentorSetup />} />
        <Route path='/login' element={<Login />} />
        <Route path='/choose-semester' element={<ChooseSemester />} />
        <Route path='/attendance' element={<Attendance />} />
        <Route path='/choose-section' element={<ChooseSection />} />
        <Route path='/choose-role' element={<RoleSelect />} />
        <Route path='/course-signup' element={<CourseSignup />} />
        <Route path='/dashboard' element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
