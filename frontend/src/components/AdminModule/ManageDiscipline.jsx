import React, { useState, useEffect } from "react";
import axios from "axios";
import DeleteConfirmModal from "../FacultyModule/View/MainComponent/Update/ConfirmDeleteModal";

const ManageDiscipline = () => {
  const [courses, setCourses] = useState([]);
  const [branches, setBranches] = useState([]);
  const [courseId, setCourseId] = useState("");
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [deleteBranchModalInfo, setDeleteBranchModalInfo] = useState({
    open: false,
    branchId: null,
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
    axios
      .get("http://localhost:5000/api/admin/courses")
      .then((res) => setCourses(res.data))
      .catch(() => alert("Failed to load courses."));
  }, []);

  useEffect(() => {
    if (courseId) {
      setLoading(true);
      axios
        .get(`http://localhost:5000/api/admin/branches/${courseId}`)
        .then((res) => setBranches(res.data))
        .catch((err) => {
          if (err.response?.status === 404) {
            setBranches([]);
          } else {
            alert("Failed to load branches.");
          }
        })
        .finally(() => setLoading(false));
    } else {
      setBranches([]);
    }
  }, [courseId]);

  const fetchBranches = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/admin/branches/${courseId}`
      );
      setBranches(res.data);
    } catch {
      setBranches([]);
    }
  };

  const addBranch = async () => {
    if (!name.trim()) return alert("Enter branch name");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/admin/branches", {
        branchName: name,
        courseId,
      });
      setName("");
      fetchBranches();
    } catch {
      alert("Failed to add branch");
    } finally {
      setLoading(false);
    }
  };

  const updateBranch = async () => {
    if (!name.trim()) return alert("Enter branch name");
    setLoading(true);
    try {
      await axios.put(
        `http://localhost:5000/api/admin/branches/${editing.branchId}`,
        { branchName: name }
      );
      setEditing(null);
      setName("");
      fetchBranches();
    } catch {
      alert("Failed to update branch");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBranch = async (id, password) => {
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
        `http://localhost:5000/api/admin/branches/${id}`
      );

      if (deleteRes.status === 200 || deleteRes.status === 204) {
        fetchBranches();
        alert("Branch deleted successfully.");
      } else {
        alert("Failed to delete branch.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete branch. Ensure no semesters depend on it.");
    } finally {
      setDeleteBranchModalInfo({ open: false, branchId: null });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-scren">
      <div className="mx-auto w-11/12 mt-20 mb-16 min-h-screen">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3">
            <h2 className="text-2xl font-bold text-white">
              Manage Disciplines
            </h2>
          </div>
          <div className="p-6">
            <DeleteConfirmModal
              isOpen={deleteBranchModalInfo.open}
              itemName="Discipline"
              onClose={() =>
                setDeleteBranchModalInfo({ open: false, branchId: null })
              }
              onConfirm={(password) =>
                handleDeleteBranch(deleteBranchModalInfo.branchId, password)
              }
            />

            {/* Program Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-slate-700 mb-1 ml-2">
                Select Program
              </label>
              <select
                className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                value={courseId}
                onChange={(e) => {
                  setCourseId(e.target.value);
                  setName("");
                  setEditing(null);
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

            {courseId && (
              <>
                {/* Discipline Form */}
                <div className="mb-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-800 mb-1 ml-2">
                    {editing ? "Edit Discipline" : "Add New Discipline"}
                  </h3>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="flex-1">
                      <input
                        type="text"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                        placeholder="Enter discipline name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    {editing ? (
                      <div className="flex gap-3">
                        <button
                          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          onClick={updateBranch}
                          disabled={loading}
                        >
                          {loading ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          ) : null}
                          Update Discipline
                        </button>
                        <button
                          className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-3 focus:ring-slate-200 focus:ring-opacity-50"
                          onClick={() => {
                            setEditing(null);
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
                        onClick={addBranch}
                        disabled={loading || !name.trim()}
                      >
                        {loading ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        ) : (
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        )}
                        Add Discipline
                      </button>
                    )}
                  </div>
                </div>

                {/* Disciplines List */}
                <div className="mt-6">
                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    {branches.length === 0 ? (
                      <div className="text-center py-12">
                        <div className="text-slate-400 mb-3">
                          <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                        <p className="text-slate-500 font-medium">No disciplines added yet</p>
                        <p className="text-slate-400 text-sm mt-1">Add your first discipline using the form above</p>
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-200">
                        {branches.map((b) => (
                          <li
                            key={b.branchId}
                            className="flex items-center justify-between px-6 py-2 hover:bg-slate-50 transition-colors duration-150"
                          >
                            <div className="flex items-center">
                              <div className="bg-indigo-100 p-2 rounded-lg mr-4">
                                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                              </div>
                              <span className="text-sm font-semibold text-slate-800">
                                {b.branchName}
                              </span>
                            </div>
                            <div className="flex gap-2">
                              <button
                                className="inline-flex items-center justify-center rounded-lg border border-indigo-500 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:ring-opacity-50"
                                onClick={() => {
                                  setName(b.branchName);
                                  setEditing(b);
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
                                  setDeleteBranchModalInfo({
                                    open: true,
                                    branchId: b.branchId,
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

export default ManageDiscipline;