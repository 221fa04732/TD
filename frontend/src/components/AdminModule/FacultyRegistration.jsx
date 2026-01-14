import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const BASE_URL = process.env.REACT_APP_BASE_URL;


const FacultyRegistration = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    name: "",
    email: "",
  });
  const [file, setFile] = useState(null);
  const [facultyList, setFacultyList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, []);

  const fetchFaculty = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/fetch-faculty`);
      setFacultyList(res.data);
    } catch (error) {
      alert("Failed to load faculty list.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.username.trim() || !formData.password.trim()) {
      alert("Faculty ID and Password are required.");
      return;
    }
    setLoading(true);
    const submitData = new FormData();
    submitData.append("username", formData.username);
    submitData.append("password", formData.password);
    submitData.append("name", formData.name);
    submitData.append("email", formData.email);
    if (file) {
      submitData.append("file", file);
    }
    try {
      const res = await axios.post(`${BASE_URL}/api/faculty-register`, submitData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Faculty registered successfully!");
      setFormData({
        username: "",
        password: "",
        name: "",
        email: "",
      });
      setFile(null);
      fetchFaculty();
    } catch (error) {
      alert("Registration error:");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await axios.delete(`${BASE_URL}/api/delete-faculty/${id}`);
      fetchFaculty();
      alert("Faculty deleted successfully.");
    } catch (error) {
      alert("Failed to delete faculty member.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-start items-center">
      <div className="w-11/12 flex justify-end items-center py-3 bg-white">
        <Link 
          to="/adminindex" 
          className="group inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-800 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
        >
          <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>Admin Dashboard</span>
          <svg className="w-4 h-4 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
      <div className="mx-auto w-11/12 mb-16">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-yellow-400/70 px-6 py-3">
            <h2 className="text-2xl font-bold text-white">
              Faculty Registration
            </h2>
          </div>
          <div className="p-6">
            {/* Registration Form */}
            <div className="mb-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-800 mb-4">
                Register New Faculty
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Required Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                      Faculty code<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      placeholder="Enter faculty code"
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      placeholder="Enter password"
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                    />
                  </div>
                </div>

                {/* Optional Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      placeholder="Enter full name"
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      placeholder="Enter email address"
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                    Faculty Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !formData.username.trim() || !formData.password.trim()}
                  className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Registering...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Register Faculty
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Faculty List */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              {loading ? (
                <div className="text-center py-12">
                  <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-slate-500">Loading faculty list...</p>
                </div>
              ) : facultyList.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-slate-400 mb-3">
                    <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <p className="text-slate-500 font-medium">No faculty members registered</p>
                  <p className="text-slate-400 text-sm mt-1">Register your first faculty member using the form above</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  {facultyList.map((f) => (
                    <div key={f.id} className="flex justify-between items-center border-b hover:bg-blue-50 ml-3">
                      <div className="flex pl-3">
                        <div className="flex items-center">
                        <div className="relative">
                            {f.photo ? (
                              <div className="w-10 h-10 rounded-full overflow-hidden ">
                                <img 
                                  src={`${BASE_URL}/api/faculty/image/${f.facultyCode}`} 
                                  alt={f.username} 
                                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                                  onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'block';
                                  }}
                                />
                              </div>
                            ) : (
                              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-md group hover:from-indigo-600 hover:to-purple-700 transition-all duration-300">
                                <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="py-4 px-6 text-sm font-semibold text-slate-800 w-24">{f.facultyCode || "-"}</div>
                        <div className="py-4 px-6 text-sm font-semibold text-slate-800">{f.name || "-"}</div>
                       </div> 
                      <button
                        className="inline-flex items-center justify-center rounded-lg border border-rose-500 bg-white px-3 py-2 text-xs font-semibold text-rose-600 transition-all duration-200 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:ring-opacity-50"
                        onClick={() => handleDelete(f.id)}
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete
                      </button>
                    </div>))}
                  </div>)}
                </div>
              </div>
            </div> 
        </div> 
    </div>
)}

export default FacultyRegistration;