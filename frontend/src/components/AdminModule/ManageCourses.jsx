import React, { useEffect, useState } from "react";
import axios from "axios";
import DeleteConfirmModal from "../FacultyModule/View/MainComponent/Update/ConfirmDeleteModal";

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [branches, setBranches] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [selectedBranchId, setSelectedBranchId] = useState("");
  const [selectedSemesterId, setSelectedSemesterId] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [subjectCode, setSubjectCode] = useState('');
  const [editingSubject, setEditingSubject] = useState(null);

  const [deleteSubjectModalInfo, setDeleteSubjectModalInfo] = useState({
    open: false,
    subjectId: null,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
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
      .catch(() => alert("Failed to load courses"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (selectedCourseId) {
      setLoading(true);
      axios
        .get(`http://localhost:5000/api/admin/branches/${selectedCourseId}`)
        .then((res) => setBranches(res.data))
        .catch((err) => {
          if (err.response?.status === 404) setBranches([]);
          else alert("Failed to load branches");
        })
        .finally(() => setLoading(false));
    } else {
      setBranches([]);
    }
  }, [selectedCourseId]);

  useEffect(() => {
    if (selectedBranchId) {
      setLoading(true);
      axios
        .get(`http://localhost:5000/api/admin/semesters/${selectedBranchId}`)
        .then((res) => setSemesters(res.data))
        .catch((err) => {
          if (err.response?.status === 404) setSemesters([]);
          else alert("Failed to load semesters");
        })
        .finally(() => setLoading(false));
    } else {
      setSemesters([]);
    }
  }, [selectedBranchId]);

  useEffect(() => {
    if (selectedSemesterId) fetchSubjects();
    else setSubjects([]);
  }, [selectedSemesterId]);

  const fetchSubjects = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5000/api/admin/subjects/${selectedSemesterId}`
      );
      setSubjects(res.data);
    } catch (err) {
      if (err.response?.status === 404) setSubjects([]);
      else alert("Failed to load subjects");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!subjectName.trim()) return alert("Enter subject name");
    if (!subjectCode.trim()) return alert("Enter subject code");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/admin/subjects", {
        subjectName,
        subjectCode,
        branchId: selectedBranchId,
        semesterId: selectedSemesterId,
      });
      setSubjectName("");
      setSubjectCode('');
      fetchSubjects();
    } catch {
      alert("Failed to add subject");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!subjectName.trim()) return alert("Enter subject name");
    if (!subjectCode.trim()) return alert("Enter subject code");
    setLoading(true);
    try {
      await axios.put(
        `http://localhost:5000/api/admin/subjects/${editingSubject.subjectId}`,
        {
          subjectName,
          subjectCode
        }
      );
      setEditingSubject(null);
      setSubjectName("");
      setSubjectCode('');
      fetchSubjects();
    } catch {
      alert("Failed to update subject");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, password) => {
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
        `http://localhost:5000/api/admin/subjects/${id}`
      );

      if (deleteRes.status === 200 || deleteRes.status === 204) {
        fetchSubjects();
        alert("Subject deleted successfully.");
      } else {
        alert("Failed to delete subject. Try again later.");
      }
    } catch {
      alert("Failed to delete subject.");
    } finally {
      setDeleteSubjectModalInfo({
        open: false,
        subjectId: null,
      });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto w-11/12 mt-20 mb-16">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-yellow-400/70 px-6 py-3">
            <h2 className="text-2xl font-bold text-white">
              Manage Courses
            </h2>
          </div>
          <div className="p-6">
            <DeleteConfirmModal
              isOpen={deleteSubjectModalInfo.open}
              itemName="Subject"
              onClose={() =>
                setDeleteSubjectModalInfo({
                  open: false,
                  subjectId: null,
                })
              }
              onConfirm={(password) =>
                handleDelete(deleteSubjectModalInfo.subjectId, password)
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
                  setSelectedSemesterId("");
                  setSubjectName("");
                  setSubjectCode('');
                  setEditingSubject(null);
                  setBranches([]);
                  setSemesters([]);
                  setSubjects([]);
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
                    setSelectedSemesterId("");
                    setSubjectName("");
                    setSubjectCode('');
                    setEditingSubject(null);
                    setSemesters([]);
                    setSubjects([]);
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

            {/* Semester Selection */}
            {selectedBranchId && (
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-1 ml-2">
                  Select Semester
                </label>
                <select
                  className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                  value={selectedSemesterId}
                  onChange={(e) => {
                    setSelectedSemesterId(e.target.value);
                    setSubjectName("");
                    setSubjectCode('');
                    setEditingSubject(null);
                    setSubjects([]);
                  }}
                >
                  <option value="">-- Choose a Semester --</option>
                  {semesters.map((s) => (
                    <option key={s.semesterId} value={s.semesterId}>
                      {s.semesterName}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Subject Form */}
            {selectedSemesterId && (
              <>
                <div className="mb-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-800 mb-3">
                    {editingSubject ? "Edit Courses" : "Add New Courses"}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                        Courses Code
                      </label>
                      <input
                        type="text"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                        placeholder="Enter courses code"
                        value={subjectCode}
                        onChange={(e) => setSubjectCode(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                        Courses Name
                      </label>
                      <input
                        type="text"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                        placeholder="Enter courses name"
                        value={subjectName}
                        onChange={(e) => setSubjectName(e.target.value)}
                      />
                    </div>
                  </div>
                  {editingSubject ? (
                    <div className="flex gap-3">
                      <button
                        className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleUpdate}
                        disabled={loading}
                      >
                        {loading ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        ) : null}
                        Update Courses
                      </button>
                      <button
                        className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-3 focus:ring-slate-200 focus:ring-opacity-50"
                        onClick={() => {
                          setEditingSubject(null);
                          setSubjectName("");
                          setSubjectCode('');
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
                      disabled={loading || !subjectName.trim() || !subjectCode.trim()}
                    >
                      {loading ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      ) : (
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      )}
                      Add Courses
                    </button>
                  )}
                </div>

                {/* Subjects List */}
                <div className="mt-6">
                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    {subjects.length === 0 ? (
                      <div className="text-center py-12">
                        <div className="text-slate-400 mb-3">
                          <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <p className="text-slate-500 font-medium">No Courses added yet</p>
                        <p className="text-slate-400 text-sm mt-1">Add your first Courses using the form above</p>
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-200">
                        {subjects.map((s) => (
                          <li
                            key={s.subjectId}
                            className="flex items-center justify-between px-6 py-3 hover:bg-slate-50 transition-colors duration-150"
                          >
                            <div className="flex items-center">
                              <div className="bg-indigo-100 p-2 rounded-lg mr-4">
                                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                              </div>
                              <div>
                                <span className="text-sm font-semibold text-slate-800 block">
                                  {s.subjectName}
                                </span>
                                <span className="text-xs text-slate-500">
                                  Code: {s.subjectCode}
                                </span>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button
                                className="inline-flex items-center justify-center rounded-lg border border-indigo-500 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:ring-opacity-50"
                                onClick={() => {
                                  setEditingSubject(s);
                                  setSubjectName(s.subjectName);
                                  setSubjectCode(s.subjectCode);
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
                                  setDeleteSubjectModalInfo({
                                    open: true,
                                    subjectId: s.subjectId,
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

export default ManageCourses;