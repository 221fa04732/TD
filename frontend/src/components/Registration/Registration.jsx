import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    registrationNo: '',
    password: '',
    confirmPassword: '',
    email: '',
    program: '',
    discipline: '',
    semester: '',
    batch: '',
    section: ''
  });

  const [dropdownData, setDropdownData] = useState({
    programs: [],
    disciplines: [],
    semesters: [],
    batches: [],
    sections: []
  });

  const [loading, setLoading] = useState({
    programs: false,
    disciplines: false,
    semesters: false,
    batches: false,
    sections: false
  });

  // Fetch programs on component mount
  useEffect(() => {
    fetchPrograms();
    fetchBatches();
  }, []);

  // Fetch disciplines when program is selected
  useEffect(() => {
    if (formData.program) {
      fetchDisciplines(formData.program);
      // Reset dependent fields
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

  // Fetch semesters when discipline is selected
  useEffect(() => {
    if (formData.discipline) {
      fetchSemesters(formData.discipline);
      // Reset dependent fields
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

  // Fetch sections when batch is selected
  useEffect(() => {
    if (formData.batch) {
      fetchSections(formData.batch);
      // Reset dependent field
      setFormData(prev => ({
        ...prev,
        section: ''
      }));
    }
  }, [formData.batch]);

  const fetchPrograms = async () => {
    setLoading(prev => ({ ...prev, programs: true }));
    try {
      const response = await fetch('http://localhost:5000/api/admin/courses');
      if (response.ok) {
        const data = await response.json();
        setDropdownData(prev => ({ ...prev, programs: data }));
      } else {
        console.error('Failed to fetch programs');
      }
    } catch (error) {
      console.error('Error fetching programs:', error);
    } finally {
      setLoading(prev => ({ ...prev, programs: false }));
    }
  };

  const fetchDisciplines = async (courseId) => {
    setLoading(prev => ({ ...prev, disciplines: true }));
    try {
      const response = await fetch(`http://localhost:5000/api/admin/branches/${courseId}`);
      if (response.ok) {
        const data = await response.json();
        setDropdownData(prev => ({ ...prev, disciplines: data }));
      } else {
        console.error('Failed to fetch disciplines');
      }
    } catch (error) {
      console.error('Error fetching disciplines:', error);
    } finally {
      setLoading(prev => ({ ...prev, disciplines: false }));
    }
  };

  const fetchSemesters = async (branchId) => {
    setLoading(prev => ({ ...prev, semesters: true }));
    try {
      const response = await fetch(`http://localhost:5000/api/admin/semesters/${branchId}`);
      if (response.ok) {
        const data = await response.json();
        setDropdownData(prev => ({ ...prev, semesters: data }));
      } else {
        console.error('Failed to fetch semesters');
      }
    } catch (error) {
      console.error('Error fetching semesters:', error);
    } finally {
      setLoading(prev => ({ ...prev, semesters: false }));
    }
  };

  const fetchBatches = async () => {
    setLoading(prev => ({ ...prev, batches: true }));
    try {
      const response = await fetch('http://localhost:5000/api/admin/batch');
      if (response.ok) {
        const data = await response.json();
        setDropdownData(prev => ({ ...prev, batches: data }));
      } else {
        console.error('Failed to fetch batches');
      }
    } catch (error) {
      console.error('Error fetching batches:', error);
    } finally {
      setLoading(prev => ({ ...prev, batches: false }));
    }
  };

  const fetchSections = async (batchId) => {
    setLoading(prev => ({ ...prev, sections: true }));
    try {
      const response = await fetch(`http://localhost:5000/api/admin/section/${batchId}`);
      if (response.ok) {
        const data = await response.json();
        setDropdownData(prev => ({ ...prev, sections: data }));
      } else {
        console.error('Failed to fetch sections');
      }
    } catch (error) {
      console.error('Error fetching sections:', error);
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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (!formData.registrationNo || !formData.password || !formData.program || 
        !formData.discipline || !formData.semester || !formData.batch || !formData.section) {
      alert('Please fill all mandatory fields!');
      return;
    }

    // Submit registration data
    const submitData = {
      registrationNo: formData.registrationNo,
      password: formData.password,
      email: formData.email || null,
      program: formData.program,
      discipline: formData.discipline,
      semester: formData.semester,
      batch: formData.batch,
      section: formData.section
    };

    console.log('Registration Data:', submitData);
    
    // Here you would typically send data to your registration API
    // await registerStudent(submitData);
    alert('Registration submitted successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          
          {/* Left Section - Info */}
          <div className="w-full lg:w-2/5 bg-gradient-to-b from-blue-600 to-blue-800 p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Student Registration</h2>
              <p className="text-blue-100">Join our educational platform</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center text-blue-100">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Quick and easy registration</span>
              </div>
              <div className="flex items-center text-blue-100">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Secure your account</span>
              </div>
              <div className="flex items-center text-blue-100">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Access all features</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-blue-500">
              <Link 
                to="/" 
                className="flex items-center justify-center text-blue-200 hover:text-white transition-colors duration-300 font-semibold"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                </svg>
                Back to Login
              </Link>
            </div>
          </div>

          {/* Right Section - Registration Form */}
          <div className="w-full lg:w-3/5 p-8">
            <div className="max-w-md mx-auto">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
                <p className="text-gray-600">Fill in your details to register as a student</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Registration Number */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Registration Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="registrationNo"
                    value={formData.registrationNo}
                    onChange={handleInputChange}
                    placeholder="Enter registration number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    required
                  />
                </div>

                {/* Email (Optional) */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-gray-400">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Create password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    required
                  />
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Confirm your password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    required
                  />
                </div>

                {/* Program Dropdown */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Program <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    required
                    disabled={loading.programs}
                  >
                    <option value="">Select Program</option>
                    {dropdownData.programs.map(program => (
                      <option key={program._id || program.id} value={program._id || program.id}>
                        {program.name || program.programName}
                      </option>
                    ))}
                  </select>
                  {loading.programs && <p className="text-sm text-gray-500 mt-1">Loading programs...</p>}
                </div>

                {/* Discipline Dropdown */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Discipline <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="discipline"
                    value={formData.discipline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    required
                    disabled={!formData.program || loading.disciplines}
                  >
                    <option value="">Select Discipline</option>
                    {dropdownData.disciplines.map(discipline => (
                      <option key={discipline._id || discipline.id} value={discipline._id || discipline.id}>
                        {discipline.name || discipline.branchName}
                      </option>
                    ))}
                  </select>
                  {loading.disciplines && <p className="text-sm text-gray-500 mt-1">Loading disciplines...</p>}
                </div>

                {/* Semester Dropdown */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Semester <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    required
                    disabled={!formData.discipline || loading.semesters}
                  >
                    <option value="">Select Semester</option>
                    {dropdownData.semesters.map(semester => (
                      <option key={semester._id || semester.id} value={semester._id || semester.id}>
                        {semester.name || semester.semesterName || `Semester ${semester.number}`}
                      </option>
                    ))}
                  </select>
                  {loading.semesters && <p className="text-sm text-gray-500 mt-1">Loading semesters...</p>}
                </div>

                {/* Batch Dropdown */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Batch <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="batch"
                    value={formData.batch}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    required
                    disabled={loading.batches}
                  >
                    <option value="">Select Batch</option>
                    {dropdownData.batches.map(batch => (
                      <option key={batch._id || batch.id} value={batch._id || batch.id}>
                        {batch.name || batch.batchName || `Batch ${batch.year}`}
                      </option>
                    ))}
                  </select>
                  {loading.batches && <p className="text-sm text-gray-500 mt-1">Loading batches...</p>}
                </div>

                {/* Section Dropdown */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Section <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="section"
                    value={formData.section}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    required
                    disabled={!formData.batch || loading.sections}
                  >
                    <option value="">Select Section</option>
                    {dropdownData.sections.map(section => (
                      <option key={section._id || section.id} value={section._id || section.id}>
                        {section.name || section.sectionName || `Section ${section.code}`}
                      </option>
                    ))}
                  </select>
                  {loading.sections && <p className="text-sm text-gray-500 mt-1">Loading sections...</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg mt-6"
                >
                  Register Now
                </button>
              </form>

              {/* Mandatory Fields Note */}
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-500">
                  <span className="text-red-500">*</span> indicates mandatory fields
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;