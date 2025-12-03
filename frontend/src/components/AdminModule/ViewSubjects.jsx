import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ViewSubjects({ sectionId }) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchSubjects = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await axios.get(
        `http://localhost:5000/api/admin/classroom/${sectionId}`
      );
      setSubjects(response.data);
    } 
    catch (err) {
      setError(true);
    } 
    finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/admin/classroom/${id}`
      );
      fetchSubjects() 
      alert("Subject removed from section successfully");
    } 
    catch (err){
      alert("Failed to remove subject");
    }
  }

  const handleDeleteFaculty = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/admin/classroom/faculty/${id}`
      );
      fetchSubjects() 
      alert("faculty removed");
    } 
    catch (err){
      alert("Failed to remove faculty");
    }
  }
 
  useEffect(() => {
    fetchSubjects();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-end items-center mb-6">
        <button
          onClick={fetchSubjects}
          disabled={loading}
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
          ) : (
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          )}
          Refresh
        </button>
      </div>

      {loading && !subjects.length ? (
        <div className="text-center py-12">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading subjects...</p>
        </div>
      ) : subjects.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200">
          <div className="text-slate-400 mb-3">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <p className="text-slate-500 font-medium">No subjects found for this section</p>
          <p className="text-slate-400 text-sm mt-1">Subjects will appear here once they are assigned to this section</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-2 font-semibold text-slate-700 text-sm">Subject Code</div>
              <div className="col-span-4 font-semibold text-slate-700 text-sm">Subject Name</div>
              <div className="col-span-4 font-semibold text-slate-700 text-sm">Assign Faculty</div>
              <div className="col-span-2 font-semibold text-slate-700 text-sm">Actions</div>
            </div>
          </div>
          
          <div className="divide-y divide-slate-200">
            {subjects.map((subject, index) => (
              <div 
                key={subject.id} 
                className="px-6 py-4 hover:bg-slate-50 transition-colors duration-150">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-2">
                    <div className="font-mono text-sm font-semibold text-slate-800">
                      {subject.subjectCode}
                    </div>
                  </div>
                  <div className="col-span-4">
                    <div className="flex items-center">
                      <div className="bg-indigo-100 p-2 rounded-lg mr-3">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <span className="text-sm text-slate-800">{subject.subjectName}</span>
                    </div>
                  </div>
                  <div className="col-span-4">
                  {subject.facultyId ? 
                    <div className="flex">
                        <button
                        onClick={() => handleDeleteFaculty(subject.id)}
                            className="bg-red-100 hover:bg-red-300 p-2 rounded-lg mr-3">
                            <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                        <div>{subject.facultyId}</div>
                    </div> : 
                    <div>Assign faculty</div>}
                  </div>
                  <div className="col-span-2">
                    <button
                      onClick={() => handleDelete(subject.id)}
                      className="inline-flex items-center justify-center rounded-lg border border-rose-500 bg-white px-4 py-2 text-xs font-semibold text-rose-600 transition-all duration-200 hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-200 focus:ring-opacity-50 disabled:opacity-50">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}