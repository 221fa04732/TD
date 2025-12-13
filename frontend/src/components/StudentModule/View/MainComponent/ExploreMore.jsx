import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ExploreMore = ({ onComplete, initialData = null }) => {
  const [step, setStep] = useState(1);
  const [academicData, setAcademicData] = useState({
    batch: initialData?.batch || '',
    program: initialData?.program || '',
    discipline: initialData?.discipline || '',
    semester: initialData?.semester || '',
    section: initialData?.section || ''
  });
  const [courses, setCourses] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [dropdownData, setDropdownData] = useState({
    batches: [],
    programs: [],
    disciplines: [],
    semesters: [],
    sections: []
  });
  const [loading, setLoading] = useState({
    batches: false,
    programs: false,
    disciplines: false,
    semesters: false,
    sections: false,
    courses: false
  });
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (step === 1) {
      const { batch, program, discipline, semester, section } = academicData;
      const complete = batch && program && discipline && semester && section;
      setIsComplete(complete);
    }
  }, [academicData, step]);

  useEffect(() => {
    if (step === 2 && selectedCourses.length > 0) {
      setIsComplete(true);
    } else if (step === 2) {
      setIsComplete(false);
    }
  }, [selectedCourses, step]);

  useEffect(() => {
    fetchBatches();
  }, []);

  useEffect(() => {
    if (academicData.batch) {
      fetchPrograms();
      if (academicData.program) {
        setAcademicData(prev => ({
          ...prev,
          program: '',
          discipline: '',
          semester: '',
          section: ''
        }));
        setDropdownData(prev => ({
          ...prev,
          programs: [],
          disciplines: [],
          semesters: [],
          sections: []
        }));
      }
    }
  }, [academicData.batch]);

  useEffect(() => {
    if (academicData.program) {
      fetchDisciplines(academicData.program);
      setAcademicData(prev => ({
        ...prev,
        discipline: '',
        semester: '',
        section: ''
      }));
      setDropdownData(prev => ({
        ...prev,
        disciplines: [],
        semesters: [],
        sections: []
      }));
    }
  }, [academicData.program]);

  useEffect(() => {
    if (academicData.discipline) {
      fetchSemesters(academicData.discipline);
      setAcademicData(prev => ({
        ...prev,
        semester: '',
        section: ''
      }));
      setDropdownData(prev => ({
        ...prev,
        semesters: [],
        sections: []
      }));
    }
  }, [academicData.discipline]);

  useEffect(() => {
    if (academicData.batch && academicData.semester) {
      fetchSections();
    } else {
      setAcademicData(prev => ({ ...prev, section: '' }));
      setDropdownData(prev => ({ ...prev, sections: [] }));
    }
  }, [academicData.batch, academicData.semester]);

  useEffect(() => {
    if (step === 2 && academicData.section) {
      fetchCourses(academicData.section);
    }
  }, [step, academicData.section]);

  const fetchBatches = async () => {
    setLoading(prev => ({ ...prev, batches: true }));
    try {
      const response = await axios.get('http://localhost:5000/api/admin/batches');
      setDropdownData(prev => ({ ...prev, batches: response.data.data }));
    } catch (error) {
      console.error('Error fetching batches:', error);
    } finally {
      setLoading(prev => ({ ...prev, batches: false }));
    }
  };

  const fetchPrograms = async () => {
    setLoading(prev => ({ ...prev, programs: true }));
    try {
      const response = await axios.get('http://localhost:5000/api/admin/courses');
      setDropdownData(prev => ({ ...prev, programs: response.data }));
    } catch (error) {
      console.error('Error fetching programs:', error);
    } finally {
      setLoading(prev => ({ ...prev, programs: false }));
    }
  };

  const fetchDisciplines = async (courseId) => {
    setLoading(prev => ({ ...prev, disciplines: true }));
    try {
      const response = await axios.get(`http://localhost:5000/api/admin/branches/${courseId}`);
      setDropdownData(prev => ({ ...prev, disciplines: response.data }));
    } catch (error) {
      console.error('Error fetching disciplines:', error);
      setDropdownData(prev => ({ ...prev, disciplines: [] }));
    } finally {
      setLoading(prev => ({ ...prev, disciplines: false }));
    }
  };

  const fetchSemesters = async (branchId) => {
    setLoading(prev => ({ ...prev, semesters: true }));
    try {
      const response = await axios.get(`http://localhost:5000/api/admin/semesters/${branchId}`);
      setDropdownData(prev => ({ ...prev, semesters: response.data }));
    } catch (error) {
      console.error('Error fetching semesters:', error);
      setDropdownData(prev => ({ ...prev, semesters: [] }));
    } finally {
      setLoading(prev => ({ ...prev, semesters: false }));
    }
  };

  const fetchSections = async () => {
    if (!academicData.batch || !academicData.semester) return;
    
    setLoading(prev => ({ ...prev, sections: true }));
    try {
      const response = await axios.get(
        `http://localhost:5000/api/admin/sections?semId=${academicData.semester}&batchId=${academicData.batch}`
      );
      setDropdownData(prev => ({ 
        ...prev, 
        sections: response.data.result || [] 
      }));
    } catch (error) {
      console.error('Error fetching sections:', error);
      setDropdownData(prev => ({ ...prev, sections: [] }));
    } finally {
      setLoading(prev => ({ ...prev, sections: false }));
    }
  };

  const fetchCourses = async (sectionId) => {
    setLoading(prev => ({ ...prev, courses: true }));
    try {
      const response = await axios.get(
        `http://localhost:5000/api/student/classroom/${sectionId}`
      );
      setCourses(response.data.result);
    } catch (error) {
      console.error('Error fetching courses:', error);
      setCourses([]);
    } finally {
      setLoading(prev => ({ ...prev, courses: false }));
    }
  };

  
  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setAcademicData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNextStep = () => {
    if (step === 1 && isComplete) {
      setStep(2);
    } else if (step === 2 && isComplete && onComplete) {
      onComplete({
        ...academicData,
        selectedCourses: selectedCourses
      });
    }
  };

  const handlePreviousStep = () => {
    if (step === 2) {
      setStep(1);
      setSelectedCourses([]);
    }
  };

  useEffect(()=>{
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
  }, [handleNextStep, handlePreviousStep])

  const renderStep1 = () => (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800 flex items-center">
            Select Academic Details
          </h3>
          <Link 
            to="/studentindex" 
            className="group inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-800 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1">
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Student Dashboard</span>
            <svg className="w-4 h-4 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
            Batch <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              name="batch"
              value={academicData.batch}
              onChange={handleSelectChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 appearance-none bg-white"
              required>
              <option value="">Select Batch</option>
              {dropdownData.batches.map(batch => (
                <option key={batch.id} value={batch.id}>
                  {batch.batchName}
                </option>
              ))}
            </select>
            <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
            Program <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              name="program"
              value={academicData.program}
              onChange={handleSelectChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 appearance-none bg-white"
              disabled={!academicData.batch}
              required>
              <option value="">Select Program</option>
              {dropdownData.programs.map(program => (
                <option key={program.courseId} value={program.courseId}>
                  {program.courseName}
                </option>
              ))}
            </select>
            <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
            Discipline <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              name="discipline"
              value={academicData.discipline}
              onChange={handleSelectChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 appearance-none bg-white"
              disabled={!academicData.program}
              required>
              <option value="">Select Discipline</option>
              {dropdownData.disciplines.map(discipline => (
                <option key={discipline.branchId} value={discipline.branchId}>
                  {discipline.branchName}
                </option>
              ))}
            </select>
            <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
            Semester <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              name="semester"
              value={academicData.semester}
              onChange={handleSelectChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 appearance-none bg-white"
              disabled={!academicData.discipline}
              required>
              <option value="">Select Semester</option>
              {dropdownData.semesters.map(semester => (
                <option key={semester.semesterId} value={semester.semesterId}>
                  {semester.semesterName}
                </option>
              ))}
            </select>
            <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
            Section <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              name="section"
              value={academicData.section}
              onChange={handleSelectChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 appearance-none bg-white"
              disabled={!academicData.batch || !academicData.semester}
              required>
              <option value="">Select Section</option>
              {dropdownData.sections.map(section => (
                <option key={section.id} value={section.id}>
                  {section.sectionName}
                </option>
              ))}
            </select>
            <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800 flex items-center">
            Select Courses
          </h3>
          <Link 
            to="/studentindex" 
            className="group inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-800 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1">
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Student Dashboard</span>
            <svg className="w-4 h-4 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
      {loading.courses ? (
        <div className="flex justify-center items-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading available courses...</p>
          </div>
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h4 className="text-lg font-medium text-gray-700 mb-2">No courses available</h4>
          <p className="text-gray-500">There are no courses assigned to this section yet.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
              {courses.map((course, index) => (
                <Link to={`/studentindex/explore-material/${course.classroomId}`}
                  key={index}
                  className="flex items-start group rounded-xl border border-slate-200 p-6 hover:scale-105 bg-green-50/40 no-underline">
                  <svg className="w-8 h-8 text-green-600 mr-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <div className="flex flex-col">
                    <h3 className="font-bold text-lg text-slate-800 group-hover:text-green-700 mb-2">
                      {course.subjectName}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-600">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-sm font-medium">Code: {course.subjectCode}</span>
                    </div>
                  </div>
                </Link>
              ))}  
            </div>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen w-full flex justify-center items-start pt-6 pb-16">
      <div className="w-11/12">
        {step === 1 ? renderStep1() : renderStep2()}
        <div className="w-full flex items-center">
        {step === 1 ? (<div className='w-full flex justify-end items-center'>
            <button
                type="button"
                onClick={handleNextStep}
                disabled={!isComplete}
                className={`px-6 py-2.5 font-semibold rounded-md transition-all duration-300 flex items-center bg-blue-500 text-white hover:bg-blue-700`}>
                    <span>Select Courses</span>
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
            </button></div>) : (<div className='w-full flex justify-start items-center'>
            <button
                type="button"
                onClick={handlePreviousStep}
                className={`px-6 py-2.5 font-semibold rounded-md transition-all duration-300 flex items-center bg-blue-500 text-white hover:bg-blue-700`}>
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Academic Details
            </button></div>)}
        </div>
      </div>
    </div>
  );
};

export default ExploreMore;