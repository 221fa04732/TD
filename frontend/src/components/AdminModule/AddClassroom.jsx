import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import ViewSubjects from "./ViewSubjects";
import { Link } from "react-router-dom";

const AddClassroom = () => {
  const { id } = useParams();

  const [courses, setCourses] = useState([]);
  const [branches, setBranches] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [sections, setSections] = useState([]);
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [selectedBranchId, setSelectedBranchId] = useState("");
  const [selectedSemesterId, setSelectedSemesterId] = useState("");
  const [sectionName, setSectionName] = useState("");
  const [editingSection, setEditingSection] = useState(null);
  const [openSectionId, setOpenSectionId] = useState([]);
  const [deleteSectionModalInfo, setDeleteSectionModalInfo] = useState({
    open: false,
    sectionId: null,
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
    if (selectedSemesterId) fetchSections();
    else setSections([]);
  }, [selectedSemesterId]);

  const fetchSections = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5000/api/admin/sections?semId=${selectedSemesterId}&batchId=${id}`
      );
      setSections(res.data.result);
    } catch (err) {
      if (err.response?.status === 404) setSections([]);
      else alert("Failed to load sections");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!sectionName.trim()) return alert("Enter section name");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/admin/sections", {
        sectionName,
        semesterId: selectedSemesterId,
        batchId: id
      });
      setSectionName("");
      fetchSections();
    } catch {
      alert("Failed to add section");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!sectionName.trim()) return alert("Enter section name");
    setLoading(true);
    try {
      await axios.put(
        `http://localhost:5000/api/admin/sections/${editingSection}`,
        {
          sectionName,
        }
      );
      setEditingSection(null);
      setSectionName("");
      fetchSections();
    } catch {
      alert("Failed to update section");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      const deleteRes = await axios.delete(
        `http://localhost:5000/api/admin/sections/${id}`
      );
        fetchSections();
        alert("Section deleted successfully.");
    } 
    catch {
      alert("Failed to delete section.");
    } 
    finally {
      setDeleteSectionModalInfo({
        open: false,
        sectionId: null,
      });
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
          <div className="bg-purple-500 px-6 py-3">
            <h2 className="text-2xl font-bold text-white">
              Manage Sections
            </h2>
          </div>
          <div className="p-6">
            {/* Program Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-1 ml-2">
                Select Program
              </label>
              <select
                className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-purple-500 focus:outline-none focus:ring-3 focus:ring-purple-200 focus:ring-opacity-50 hover:border-slate-400"
                value={selectedCourseId}
                onChange={(e) => {
                  setSelectedCourseId(e.target.value);
                  setSelectedBranchId("");
                  setSelectedSemesterId("");
                  setSectionName("");
                  setEditingSection(null);
                  setBranches([]);
                  setSemesters([]);
                  setSections([]);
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
                  className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-purple-500 focus:outline-none focus:ring-3 focus:ring-purple-200 focus:ring-opacity-50 hover:border-slate-400"
                  value={selectedBranchId}
                  onChange={(e) => {
                    setSelectedBranchId(e.target.value);
                    setSelectedSemesterId("");
                    setSectionName("");
                    setEditingSection(null);
                    setSemesters([]);
                    setSections([]);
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
                  className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-purple-500 focus:outline-none focus:ring-3 focus:ring-purple-200 focus:ring-opacity-50 hover:border-slate-400"
                  value={selectedSemesterId}
                  onChange={(e) => {
                    setSelectedSemesterId(e.target.value);
                    setSectionName("");
                    setEditingSection(null);
                    setSections([]);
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

            {/* Section Form */}
            {selectedSemesterId && (
              <>
                <div className="mb-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-800 mb-3">
                    {editingSection ? "Edit Section" : "Add New Section"}
                  </h3>
                  <div className="mb-2">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1 ml-2">
                        Section Name
                      </label>
                      <input
                        type="text"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-purple-500 focus:outline-none focus:ring-3 focus:ring-purple-200 focus:ring-opacity-50 hover:border-slate-400"
                        placeholder="Enter section name (e.g., A, B, C, Morning, Evening)"
                        value={sectionName}
                        onChange={(e) => setSectionName(e.target.value)}
                      />
                    </div>
                  </div>
                  {editingSection ? (
                    <div className="flex gap-3">
                      <button
                        className="inline-flex items-center justify-center rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-purple-700 focus:outline-none focus:ring-3 focus:ring-purple-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleUpdate}
                        disabled={loading}
                      >
                        {loading ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        ) : null}
                        Update Section
                      </button>
                      <button
                        className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-3 focus:ring-slate-200 focus:ring-opacity-50"
                        onClick={() => {
                          setEditingSection(null);
                          setSectionName("");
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
                      disabled={loading || !sectionName.trim()}
                    >
                      {loading ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      ) : (
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      )}
                      Add Section
                    </button>
                  )}
                </div>

                {/* Sections List */}
                <div className="mt-6">
                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    {sections.length === 0 ? (
                      <div className="text-center py-12">
                        <div className="text-slate-400 mb-3">
                          <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        </div>
                        <p className="text-slate-500 font-medium">No sections added yet</p>
                        <p className="text-slate-400 text-sm mt-1">Add your first section using the form above</p>
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-200">
                        {sections.map((s) => (
                          <div key={s.id}>
                            <li
                                className="flex items-center justify-between px-6 py-3 hover:bg-slate-50 transition-colors duration-150">
                                <div className="flex items-center">
                                <div className="bg-purple-100 p-2 rounded-lg mr-4">
                                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <span className="text-sm font-semibold text-slate-800 block">
                                    Section {s.sectionName}
                                    </span>
                                </div>
                                </div>
                                <div className="flex gap-2">
                              <button
                                onClick={() => {
                                    setOpenSectionId(prev => {
                                        if (prev.includes(s.id)) {
                                            return prev.filter(id => id !== s.id);
                                        }
                                        return [...prev, s.id];
                                    });
                                }}
                                className="inline-flex items-center justify-center rounded-lg border border-indigo-500 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:ring-opacity-50 no-underline"
                                >
                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                                View subject
                                </button>
                                <button
                                    className="inline-flex items-center justify-center rounded-lg border border-purple-500 bg-white px-4 py-2 text-xs font-semibold text-purple-600 transition-all duration-200 hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:ring-opacity-50"
                                    onClick={() => {
                                    setEditingSection(s.id);
                                    setSectionName(s.sectionName);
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
                                    handleDelete(s.id)
                                    }
                                >
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                    Delete
                                </button>
                              </div>
                            </li>
                            {openSectionId.map((items)=> items === s.id && (
                                <ViewSubjects sectionId={s.id} />
                            ))}
                          </div>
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

export default AddClassroom;