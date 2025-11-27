import React, { useState, useEffect } from "react";
import axios from "axios";
import DeleteConfirmModal from "../FacultyModule/View/MainComponent/Update/ConfirmDeleteModal";

const ManageProgram = () => {
  const [courses, setCourses] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [deleteCourseModalInfo, setDeleteCourseModalInfo] = useState({
    open: false,
    courseId: null,
  });

  useEffect(()=>{
    window.scrollTo({
      top : 0,
      behavior : "smooth"
    })
  }, [])

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("userState"));
    setUsername(storedUser?.username || "");
  }, []);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/courses");
      setCourses(res.data);
    } catch (err) {
      console.error("Failed to fetch courses:", err);
      alert("Error loading courses.");
    }
  };

  const handleAdd = async () => {
    if (!name.trim()) return alert("Please enter a program name.");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/admin/courses", {
        courseName: name,
      });
      setName("");
      fetchCourses();
    } catch (err) {
      alert("Failed to add program.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!name.trim()) return alert("Please enter a program name.");
    setLoading(true);
    try {
      await axios.put(`http://localhost:5000/api/admin/courses/${editingId}`, {
        courseName: name,
      });
      setName("");
      setEditingId(null);
      fetchCourses();
    } catch (err) {
      alert("Failed to update program.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCourse = async (id, password) => {
    setLoading(true);
    try {
      if (!username) {
        alert("Username not available. Please login again.");
        return;
      }

      if (!password) {
        alert("Password is required.");
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/verify-password",
        {
          username,
          password,
        }
      );

      if (!res.data.success) {
        alert(res.data.message || "Password is incorrect.");
        return;
      }

      const deleteRes = await axios.delete(
        `http://localhost:5000/api/admin/courses/${id}`
      );

      if (deleteRes.status === 200 || deleteRes.status === 204) {
        fetchCourses();
        alert("Program deleted successfully.");
      } else {
        alert("Failed to delete program. Try again later.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete program. Make sure no branches depend on it.");
    } finally {
      setDeleteCourseModalInfo({ open: false, courseId: null });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-scren">
      <div className="mx-auto w-11/12 mt-20 mb-16">
        <div className="bg-white rounded-2xl  border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3">
            <h2 className="text-2xl font-bold text-white">
              Manage Programs
            </h2>
          </div>
          <div className="p-6">
            <DeleteConfirmModal
              isOpen={deleteCourseModalInfo.open}
              itemName="Program"
              onClose={() =>
                setDeleteCourseModalInfo({ open: false, courseId: null })
              }
              onConfirm={(password) =>
                handleDeleteCourse(deleteCourseModalInfo.courseId, password)
              }
            />

            {/* Program Form */}
            <div className="mb-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 mb-1 ml-2">
                {editingId ? "Edit Program" : "Add New Program"}
              </h3>
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex-1">
                  <input
                    type="text"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-4 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                    placeholder="Enter program name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                {editingId ? (
                  <div className="flex gap-3">
                    <button
                      className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={handleUpdate}
                      disabled={loading}
                    >
                      {loading ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      ) : null}
                      Update Program
                    </button>
                    <button
                      className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-3 focus:ring-slate-200 focus:ring-opacity-50"
                      onClick={() => {
                        setEditingId(null);
                        setName("");
                      }}
                      disabled={loading}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleAdd}
                    disabled={loading || !name.trim()}
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    ) : (
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    )}
                    Add Program
                  </button>
                )}
              </div>
            </div>

            {/* Programs List */}
            <div className="mt-6">
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                {courses.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-slate-400 mb-3">
                      <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <p className="text-slate-500 font-medium">No programs added yet</p>
                    <p className="text-slate-400 text-sm mt-1">Add your first program using the form above</p>
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-200">
                    {courses.map((c) => (
                      <li
                        key={c.courseId}
                        className="flex items-center justify-between px-6 py-2 hover:bg-slate-50 transition-colors duration-150"
                      >
                        <div className="flex items-center">
                          <div className="bg-indigo-100 p-2 rounded-lg mr-4">
                            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                          </div>
                          <span className="text-sm font-semibold text-slate-800">
                            {c.courseName}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            className="inline-flex items-center justify-center rounded-lg border border-indigo-500 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:ring-opacity-50"
                            onClick={() => {
                              setName(c.courseName);
                              setEditingId(c.courseId);
                            }}
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Edit
                          </button>
                          <button
                            className="inline-flex items-center justify-center rounded-lg border border-rose-500 bg-white px-4 py-2 text-xs font-semibold text-rose-600 transition-all duration-200 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:ring-opacity-50"
                            onClick={() =>
                              setDeleteCourseModalInfo({
                                open: true,
                                courseId: c.courseId,
                              })
                            }
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Delete
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageProgram;