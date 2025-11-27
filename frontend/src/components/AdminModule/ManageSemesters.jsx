import React, { useEffect, useState } from "react";
import axios from "axios";
import DeleteConfirmModal from "../FacultyModule/View/MainComponent/Update/ConfirmDeleteModal";

const ManageSemesters = () => {
  const [courses, setCourses] = useState([]);
  const [branches, setBranches] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [selectedBranchId, setSelectedBranchId] = useState("");
  const [semesterName, setSemesterName] = useState("");
  const [editingSemester, setEditingSemester] = useState(null);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [deleteSemesterModalInfo, setDeleteSemesterModalInfo] = useState({
    open: false,
    semesterId: null,
  });

  useEffect(() => {
    window.scrollTo({
      top : 0,
      behavior : "smooth"
    });
  }, []);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("userState"));
    setUsername(storedUser?.username || "");
  }, []);

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5000/api/admin/courses")
      .then((res) => setCourses(res.data))
      .catch((err) => {
        console.error("Error fetching courses", err);
        alert("Failed to load courses.");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (selectedCourseId) {
      setLoading(true);
      axios
        .get(`http://localhost:5000/api/admin/branches/${selectedCourseId}`)
        .then((res) => setBranches(res.data))
        .catch((err) => {
          if (err.response?.status === 404) {
            setBranches([]);
          } else {
            console.error("Error fetching branches", err);
            alert("Failed to load branches.");
          }
        })
        .finally(() => setLoading(false));
    } else {
      setBranches([]);
      setSemesters([]);
    }
  }, [selectedCourseId]);

  useEffect(() => {
    if (selectedBranchId) {
      setLoading(true);
      axios
        .get(`http://localhost:5000/api/admin/semesters/${selectedBranchId}`)
        .then((res) => setSemesters(res.data))
        .catch((err) => {
          if (err.response?.status === 404) {
            setSemesters([]);
          } else {
            console.error("Error fetching semesters", err);
            alert("Failed to load semesters.");
          }
        })
        .finally(() => setLoading(false));
    } else {
      setSemesters([]);
    }
  }, [selectedBranchId]);

  const fetchSemesters = () => {
    axios
      .get(`http://localhost:5000/api/admin/semesters/${selectedBranchId}`)
      .then((res) => setSemesters(res.data))
      .catch(() => setSemesters([]));
  };

  const addSemester = async () => {
    if (!semesterName.trim()) return alert("Enter semester name.");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/admin/semesters", {
        semesterName,
        branchId: selectedBranchId,
      });
      setSemesterName("");
      fetchSemesters();
    } catch {
      alert("Failed to add semester.");
    } finally {
      setLoading(false);
    }
  };

  const updateSemester = async () => {
    if (!semesterName.trim()) return alert("Enter semester name.");
    setLoading(true);
    try {
      await axios.put(
        `http://localhost:5000/api/admin/semesters/${editingSemester.semesterId}`,
        { semesterName }
      );
      setEditingSemester(null);
      setSemesterName("");
      fetchSemesters();
    } catch {
      alert("Failed to update semester.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSemester = async (id, password) => {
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
        `http://localhost:5000/api/admin/semesters/${id}`
      );

      if (deleteRes.status === 200 || deleteRes.status === 204) {
        fetchSemesters();
        alert("Semester deleted successfully.");
      } else {
        alert("Failed to delete semester.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete semester. Make sure no subjects depend on it.");
    } finally {
      setDeleteSemesterModalInfo({ open: false, semesterId: null });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto w-11/12 mt-20 mb-16">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-yellow-400/70 px-6 py-3">
            <h2 className="text-2xl font-bold text-white">
              Manage Semesters
            </h2>
          </div>
          <div className="p-6">
            <DeleteConfirmModal
              isOpen={deleteSemesterModalInfo.open}
              itemName="Semester"
              onClose={() =>
                setDeleteSemesterModalInfo({ open: false, semesterId: null })
              }
              onConfirm={(password) =>
                handleDeleteSemester(deleteSemesterModalInfo.semesterId, password)
              }
            />

            {/* Program Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-1 ml-2">
                Select Program
              </label>
              <select
                className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                value={selectedCourseId}
                onChange={(e) => {
                  setSelectedCourseId(e.target.value);
                  setSelectedBranchId("");
                  setSemesterName("");
                  setSemesters([]);
                  setEditingSemester(null);
                }}
              >
                <option value="">-- Choose a Program --</option>
                {courses.map((c) => (
                  <option key={c.courseId} value={c.courseId}>
                    {c.courseName}
                  </option>
                ))}
              </select>
            </div>

            {/* Discipline Selection */}
            {selectedCourseId && (
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-1 ml-2">
                  Select Discipline
                </label>
                <select
                  className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                  value={selectedBranchId}
                  onChange={(e) => {
                    setSelectedBranchId(e.target.value);
                    setSemesterName("");
                    setEditingSemester(null);
                  }}
                >
                  <option value="">-- Choose a Discipline --</option>
                  {branches.map((b) => (
                    <option key={b.branchId} value={b.branchId}>
                      {b.branchName}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Semester Form */}
            {selectedBranchId && (
              <>
                <div className="mb-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-800 mb-1 ml-2">
                    {editingSemester ? "Edit Semester" : "Add New Semester"}
                  </h3>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="flex-1">
                      <input
                        type="text"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                        placeholder="Enter semester name (e.g., Semester 1)"
                        value={semesterName}
                        onChange={(e) => setSemesterName(e.target.value)}
                      />
                    </div>
                    {editingSemester ? (
                      <div className="flex gap-3">
                        <button
                          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          onClick={updateSemester}
                          disabled={loading}
                        >
                          {loading ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          ) : null}
                          Update Semester
                        </button>
                        <button
                          className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-3 focus:ring-slate-200 focus:ring-opacity-50"
                          onClick={() => {
                            setEditingSemester(null);
                            setSemesterName("");
                          }}
                          disabled={loading}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 focus:outline-none focus:ring-3 focus:ring-emerald-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={addSemester}
                        disabled={loading || !semesterName.trim()}
                      >
                        {loading ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        ) : (
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        )}
                        Add Semester
                      </button>
                    )}
                  </div>
                </div>

                {/* Semesters List */}
                <div className="mt-6">
                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    {semesters.length === 0 ? (
                      <div className="text-center py-12">
                        <div className="text-slate-400 mb-3">
                          <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                        <p className="text-slate-500 font-medium">No semesters added yet</p>
                        <p className="text-slate-400 text-sm mt-1">Add your first semester using the form above</p>
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-200">
                        {semesters.map((s) => (
                          <li
                            key={s.semesterId}
                            className="flex items-center justify-between px-6 py-3 hover:bg-slate-50 transition-colors duration-150"
                          >
                            <div className="flex items-center">
                              <div className="bg-indigo-100 p-2 rounded-lg mr-4">
                                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </div>
                              <span className="text-sm font-semibold text-slate-800">
                                {s.semesterName}
                              </span>
                            </div>
                            <div className="flex gap-2">
                              <button
                                className="inline-flex items-center justify-center rounded-lg border border-indigo-500 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:ring-opacity-50"
                                onClick={() => {
                                  setSemesterName(s.semesterName);
                                  setEditingSemester(s);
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
                                  setDeleteSemesterModalInfo({
                                    open: true,
                                    semesterId: s.semesterId,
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
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageSemesters;