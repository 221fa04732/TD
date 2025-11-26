import { Routes, Route } from 'react-router-dom';
import ManageCourses from './ManageCourses';
import ManageDiscipline from './ManageDiscipline';
import ManageSemesters from './ManageSemesters';
import ManageProgram from './ManageProgram';
import Contact from '../OtherComponent/Contact';
import Terms from '../OtherComponent/Terms';
import Privacy from '../OtherComponent/Privacy';
import FacultyRegistration from './FacultyRegistration'; 
import AddFacultyDetalis from './AddFacultyDetalis/AddFacultyDetalis'; 
import AdminDashboard from './AdminLanding';
const AdminIndex = () => {
  return (<div className='mt-16'>
    <Routes>
      <Route path='/' element={<AdminDashboard />}/>
      <Route path="courses" element={<ManageProgram />} />
      <Route path="branches" element={<ManageDiscipline />} />
      <Route path="semesters" element={<ManageSemesters />} />
      <Route path="subjects" element={<ManageCourses />} />
      <Route path="faculty-registration" element= {<FacultyRegistration/>}/>
      <Route path="/addfacultydetails" element={<AddFacultyDetalis />} />
      <Route path="contact" element={<Contact />} />
      <Route path="terms" element={<Terms />} />
      <Route path="privacy" element={<Privacy />} />
    </Routes>
  </div>
)};

export default AdminIndex;
