import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    registrationNo: '',
    password: '',
    email: '',
    batch: '', 
    program: '',
    discipline: '',
    semester: '',
    section: ''
  });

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
    sections: false
  });

  const [errors, setErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchBatches();
  }, []);

  // Fetch batches first
  const fetchBatches = async () => {
    setLoading(prev => ({ ...prev, batches: true }));
    try {
      const response = await axios.get('http://localhost:5000/api/admin/batches');
      setDropdownData(prev => ({ ...prev, batches: response.data.data }));
    } catch (error) {
      console.error('Error fetching batches:', error);
      alert('Failed to load batches');
    } finally {
      setLoading(prev => ({ ...prev, batches: false }));
    }
  };

  // Fetch disciplines when program is selected
  useEffect(() => {
    if (formData.batch) {  
      fetchPrograms();
    }
  }, [formData.batch]);

  // Fetch programs
  const fetchPrograms = async () => {
    setLoading(prev => ({ ...prev, programs: true }));
    try {
      const response = await axios.get('http://localhost:5000/api/admin/courses');
      setDropdownData(prev => ({ ...prev, programs: response.data }));
    } catch (error) {
      console.error('Error fetching programs:', error);
      alert('Failed to load programs');
    } finally {
      setLoading(prev => ({ ...prev, programs: false }));
    }
  };

  // Fetch disciplines when program is selected
  useEffect(() => {
    if (formData.program) {
      fetchDisciplines(formData.program);
      setFormData(prev => ({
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
  }, [formData.program]);

  const fetchDisciplines = async (courseId) => {
    setLoading(prev => ({ ...prev, disciplines: true }));
    try {
      const response = await axios.get(`http://localhost:5000/api/admin/branches/${courseId}`);
      setDropdownData(prev => ({ ...prev, disciplines: response.data }));
    } catch (error) {
      if (error.response?.status !== 404) {
        console.error('Error fetching disciplines:', error);
      }
      setDropdownData(prev => ({ ...prev, disciplines: [] }));
    } finally {
      setLoading(prev => ({ ...prev, disciplines: false }));
    }
  };

  // Fetch semesters when discipline is selected
  useEffect(() => {
    if (formData.discipline) {
      fetchSemesters(formData.discipline);
      setFormData(prev => ({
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
  }, [formData.discipline]);

  const fetchSemesters = async (branchId) => {
    setLoading(prev => ({ ...prev, semesters: true }));
    try {
      const response = await axios.get(`http://localhost:5000/api/admin/semesters/${branchId}`);
      setDropdownData(prev => ({ ...prev, semesters: response.data }));
    } catch (error) {
      if (error.response?.status !== 404) {
        console.error('Error fetching semesters:', error);
      }
      setDropdownData(prev => ({ ...prev, semesters: [] }));
    } finally {
      setLoading(prev => ({ ...prev, semesters: false }));
    }
  };

  // Fetch sections when batch AND semester are selected
  useEffect(() => {
    if (formData.batch && formData.semester) {
      fetchSections();
    } else {
      setFormData(prev => ({ ...prev, section: '' }));
      setDropdownData(prev => ({ ...prev, sections: [] }));
    }
  }, [formData.batch, formData.semester]);

  const fetchSections = async () => {
    if (!formData.batch || !formData.semester) return;
    
    setLoading(prev => ({ ...prev, sections: true }));
    try {
      const response = await axios.get(
        `http://localhost:5000/api/admin/sections?semId=${formData.semester}&batchId=${formData.batch}`
      );
      setDropdownData(prev => ({ ...prev, sections: response.data.result || [] }));
    } catch (error) {
      if (error.response?.status !== 404) {
        console.error('Error fetching sections:', error);
      }
      setDropdownData(prev => ({ ...prev, sections: [] }));
    } finally {
      setLoading(prev => ({ ...prev, sections: false }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors(false)
    const submitData = {
      name: formData.name,
      registrationNo: formData.registrationNo,
      password: formData.password,
      email: formData.email || null,
      batch: formData.batch,
      program: formData.program,
      discipline: formData.discipline,
      semester: formData.semester,
      section: formData.section
    };
    
    try {
      const response = await axios.post('http://localhost:5000/api/register', submitData);
      if (response.status === 201) {
        alert('Registration successful!');
        setFormData({
          name: '',
          registrationNo: '',
          password: '',
          email: '',
          batch: '',
          program: '',
          discipline: '',
          semester: '',
          section: ''
        })
      }
    } 
    catch (error) {
      setErrors(true)
    } 
    finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
          <div className="lg:col-span-2">
            <div className="flex flex-col justify-center items-center bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="w-full flex justify-center itens-center bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
                <h2 className="text-2xl font-bold text-white flex items-center">Create Your Account</h2>
              </div>
              <form onSubmit={handleSubmit} className="w-full p-8 flex flex-col justify-center items-center">
                <div className="w-full mb-10">
                  <div className="flex items-center mb-2">
                    <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
                  </div> 
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          required
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Mrityunjay Kumar"
                          className={`w-full py-2.5 pl-10 pr-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 ${
                            errors.name ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      {errors.name && <p className="text-red-500 text-sm mt-2">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
                        Registration Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          required
                          type="text"
                          name="registrationNo"
                          value={formData.registrationNo}
                          onChange={handleInputChange}
                          placeholder="221fa04732"
                          className={`w-full py-2.5 pl-10 pr-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 ${
                            errors.registrationNo ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                        </svg>
                      </div>
                      {errors.registrationNo && <p className="text-red-500 text-sm mt-2">{errors.registrationNo}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
                        Email Address <span className="text-gray-400">(Optional)</span>
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="example@gmail.com"
                          className={`w-full py-2.5 pl-10 pr-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 ${
                            errors.email ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
                        Password <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          required
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          placeholder="••••••••"
                          className={`w-full pr-3 py-2.5 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 ${
                            errors.password ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      {errors.password && <p className="text-red-500 text-sm mt-2">{errors.password}</p>}
                    </div>
                  </div>
                </div>
                <div className="w-full mb-10">
                  <div className="flex items-center mb-2">
                    <h3 className="text-xl font-bold text-gray-900">Academic Information</h3>
                  </div>
                  <div className=" grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
                        Batch <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          name="batch"
                          value={formData.batch}
                          onChange={handleInputChange}
                          className={`w-full pr-3 py-2.5 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 appearance-none ${
                            errors.batch ? 'border-red-500' : 'border-gray-300'
                          }`}
                          disabled={loading.batches}
                        >
                          <option value="">Select Batch</option>
                          {dropdownData.batches.map(batch => (
                            <option key={batch.id} value={batch.id}>
                              {batch.batchName}
                            </option>
                          ))}
                        </select>
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                      {errors.batch && <p className="text-red-500 text-sm mt-2">{errors.batch}</p>}
                      {loading.batches && <p className="text-blue-500 text-sm mt-2 animate-pulse">Loading batches...</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
                        Program <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          name="program"
                          value={formData.program}
                          onChange={handleInputChange}
                          className={`w-full pr-3 py-2.5 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 appearance-none ${
                            errors.program ? 'border-red-500' : 'border-gray-300'
                          }`}
                          disabled={loading.programs || !formData.batch}
                        >
                          <option value="">Select Program</option>
                          {dropdownData.programs.map(program => (
                            <option key={program.courseId} value={program.courseId}>
                              {program.courseName}
                            </option>
                          ))}
                        </select>
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                      {errors.program && <p className="text-red-500 text-sm mt-2">{errors.program}</p>}
                      {loading.programs && <p className="text-blue-500 text-sm mt-2 animate-pulse">Loading programs...</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
                        Discipline <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          name="discipline"
                          value={formData.discipline}
                          onChange={handleInputChange}
                          className={`w-full pr-3 py-2.5 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 appearance-none ${
                            errors.discipline ? 'border-red-500' : 'border-gray-300'
                          }`}
                          disabled={!formData.program || loading.disciplines}
                        >
                          <option value="">Select Discipline</option>
                          {dropdownData.disciplines.map(discipline => (
                            <option key={discipline.branchId} value={discipline.branchId}>
                              {discipline.branchName}
                            </option>
                          ))}
                        </select>
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                      {errors.discipline && <p className="text-red-500 text-sm mt-2">{errors.discipline}</p>}
                      {loading.disciplines && <p className="text-blue-500 text-sm mt-2 animate-pulse">Loading disciplines...</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
                        Semester <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          name="semester"
                          value={formData.semester}
                          onChange={handleInputChange}
                          className={`w-full pr-3 py-2.5 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 appearance-none ${
                            errors.semester ? 'border-red-500' : 'border-gray-300'
                          }`}
                          disabled={!formData.discipline || loading.semesters}
                        >
                          <option value="">Select Semester</option>
                          {dropdownData.semesters.map(semester => (
                            <option key={semester.semesterId} value={semester.semesterId}>
                              {semester.semesterName}
                            </option>
                          ))}
                        </select>
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                      {errors.semester && <p className="text-red-500 text-sm mt-2">{errors.semester}</p>}
                      {loading.semesters && <p className="text-blue-500 text-sm mt-2 animate-pulse">Loading semesters...</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 ml-2">
                        Section <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          name="section"
                          value={formData.section}
                          onChange={handleInputChange}
                          className={`w-full pr-3 py-2.5 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 appearance-none ${
                            errors.section ? 'border-red-500' : 'border-gray-300'
                          }`}
                          disabled={!formData.batch || !formData.semester || loading.sections}
                        >
                          <option value="">Select Section</option>
                          {dropdownData.sections.map(section => (
                            <option key={section.id} value={section.id}>
                              {section.sectionName}
                            </option>
                          ))}
                        </select>
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <svg className="w-5 h-5 text-gray-400 absolute right-3 top-3 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                      {errors.section && <p className="text-red-500 text-sm mt-2">{errors.section}</p>}
                      {loading.sections && <p className="text-blue-500 text-sm mt-2 animate-pulse">Loading sections...</p>}
                    </div>
                  </div>
                </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-1/2 group relative inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed">
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <span>Create Student Account</span>
                        <svg className="w-5 h-5 ml-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </>
                    )}
                  </button>
              </form>
              <div className='-mt-6 mb-10'>Already have an account? <Link to={'/login-model'}>signIn</Link></div>
            </div>
          </div>
        </div>
      </div>
)};

export default RegistrationPage;