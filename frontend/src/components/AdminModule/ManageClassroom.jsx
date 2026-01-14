import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const BASE_URL = process.env.REACT_APP_BASE_URL;


const ManageBatch = () => {
  const [batches, setBatches] = useState([]);
  const [batchName, setBatchName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [deleteBatchModalInfo, setDeleteBatchModalInfo] = useState({
    open: false,
    batchId: null,
  });

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, []);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("userState"));
    setUsername(storedUser?.username || "");
  }, []);

  useEffect(() => {
    fetchBatches();
  }, []);

  const fetchBatches = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/admin/batches`);
      setBatches(res.data.data);
    } catch (err) {
        
    }
  };

  const handleAdd = async () => {
    if (!batchName.trim()) return alert("Please enter a batch name.");
    setLoading(true);
    try {
      await axios.post(`${BASE_URL}/api/admin/batches`, {
        batchName: batchName,
      });
      setBatchName("");
      fetchBatches();
    } catch (err) {
      alert("Failed to add batch.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!batchName.trim()) return alert("Please enter a batch name.");
    setLoading(true);
    try {
      await axios.put(`${BASE_URL}/api/admin/batches/${editingId}`, {
        batchName: batchName,
      });
      setBatchName("");
      setEditingId(null);
      fetchBatches();
    } catch (err) {
      alert("Failed to update batch.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBatch = async (id) => {
    setLoading(true);
    try {
      const deleteRes = await axios.delete(
        `${BASE_URL}/api/admin/batches/${id}`
      );
      fetchBatches();
      alert("Batch deleted successfully.");
    } 
    catch (err) {
      console.error(err);
      alert("Failed to delete batch.");
    } 
    finally {
      setDeleteBatchModalInfo({ open: false, batchId: null });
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
          <div className="bg-blue-500 px-6 py-3">
            <h2 className="text-2xl font-bold text-white">
              Manage Classroom
            </h2>
          </div>
          <div className="p-6">
            {/* Batch Form */}
            <div className="mb-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-800 mb-1 ml-2">
                {editingId ? "Edit Batch" : "Add New Batch"}
              </h3>
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex-1">
                  <input
                    type="text"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-4 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-blue-500 focus:outline-none focus:ring-3 focus:ring-blue-200 focus:ring-opacity-50 hover:border-slate-400"
                    placeholder="Enter batch name (e.g - 2023, 2027)"
                    value={batchName}
                    onChange={(e) => setBatchName(e.target.value)}
                  />
                </div>
                {editingId ? (
                  <div className="flex gap-3">
                    <button
                      className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-200 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={handleUpdate}
                      disabled={loading}
                    >
                      {loading ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      ) : null}
                      Update Batch
                    </button>
                    <button
                      className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-3 focus:ring-slate-200 focus:ring-opacity-50"
                      onClick={() => {
                        setEditingId(null);
                        setBatchName("");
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
                    disabled={loading || !batchName.trim()}
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    ) : (
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    )}
                    Add Batch
                  </button>
                )}
              </div>
            </div>

            {/* Batches List */}
            <div className="mt-6">
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                {batches.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-slate-400 mb-3">
                      <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <p className="text-slate-500 font-medium">No batches added yet</p>
                    <p className="text-slate-400 text-sm mt-1">Add your first batch using the form above</p>
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-200">
                    {batches.map((b) => (
                      <li
                        key={b.id}
                        className="flex items-center justify-between px-6 py-2 hover:bg-slate-50 transition-colors duration-150"
                      >
                        <div className="flex items-center">
                          <div className="bg-blue-100 p-2 rounded-lg mr-4">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <span className="text-sm font-semibold text-slate-800">
                            {b.batchName}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Link to={`${b.id}?batch=${b.batchName}`}
                            className="inline-flex items-center justify-center rounded-lg border border-indigo-500 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:ring-opacity-50 no-underline">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                            </svg>
                            Add classroom
                          </Link>
                          <button
                            className="inline-flex items-center justify-center rounded-lg border border-blue-500 bg-white px-4 py-2 text-xs font-semibold text-blue-600 transition-all duration-200 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:ring-opacity-50"
                            onClick={() => {
                              setBatchName(b.batchName);
                              setEditingId(b.id);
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
                              handleDeleteBatch(b.id)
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

export default ManageBatch;