import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ViewSubjects({ sectionId }) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [openFacultyMenu, setOpenFacultyMenu] = useState(false);
  const [selectedSubjectId, setSelectedSubjectId] = useState(null)
  const [selectedFaculty, setSelectedFaculty] = useState(null)
  const [faculty, setFaculty]= useState([])
  const [openSubjectMenu, setOpenSubjectMenu] = useState(false)
  const [allSubject, setAllSubject] = useState([])
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [addSelectSubjectId, setAddSelectSubjectId] = useState(null)

  const handleAddSubject = async () => {
    try {
      const response = await axios.post(`http://localhost:5000/api/admin/classroom/add-subject`,{
        sectionId: sectionId,
        subjectId: Number(addSelectSubjectId)
      });
      alert('subject added sucessfully')
      fetchSubjects();
    } 
    catch (err) {
      console.log('error occured')
    } 
    finally{
      setOpenSubjectMenu(false)
      setSelectedSubject(null)
      setAddSelectSubjectId(null)
      setAllSubject([])
    }
  };

  const handleAssignFaculty = async () => {
    try {
      const response = await axios.put(`http://localhost:5000/api/admin/classroom/assign-faculty`,{
        facultyId: selectedFaculty, 
        classroomId: selectedSubjectId
      });
      alert('faculty added sucessfully')
      fetchSubjects();
    } 
    catch (err) {
      console.log('error occured')
    } 
    finally{
      setOpenFacultyMenu(false)
      setSelectedSubjectId(null)
      setSelectedFaculty(null)
      setFaculty([])
    }
  };

  const fetchFaculty = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/admin/faculty`
      );
      setFaculty(response.data)
    } 
    catch (err) {
      
    } 
  };

  const fetchAllSubject = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/admin/allSubject`
      );
      setAllSubject(response.data.result)
    } 
    catch (err) {
      
    } 
  };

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

  useEffect(()=>{
    fetchFaculty();
  },[openFacultyMenu])

  useEffect(()=>{
    fetchAllSubject()
  }, [openSubjectMenu])

  return (
    <div className="px-6 pb-6">
      {openFacultyMenu && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            <div className="border-b border-slate-200 px-6 py-4">
              <h3 className="text-lg font-semibold text-slate-800 text-center">
                Assign Faculty
              </h3>
            </div>
            <div className="px-6 py-4">
              <label className="mb-1 ml-3 block text-sm font-semibold text-slate-700">
                Select Faculty
              </label>
              <select
                className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                value={selectedFaculty}
                onChange={(e) => {
                  setSelectedFaculty(e.target.value)
                }}
              >
                <option value="">-- Choose a Faculty --</option>
                {faculty.map((items) => (
                  <option key={items.id} value={items.facultyCode}>
                    {items.facultyCode}
                  </option>
                ))}
              </select>
            </div>
            <div className="border-t border-slate-200 px-6 py-4">
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setOpenFacultyMenu(false)
                    setSelectedSubjectId(null)
                    setSelectedFaculty(null)
                    setFaculty([])
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow focus:outline-none focus:ring-2 focus:ring-slate-300"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    handleAssignFaculty()
                  }}
                  className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                  disabled={!selectedFaculty}
                >
                  Assign Faculty
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {openSubjectMenu && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            <div className="border-b border-slate-200 px-6 py-4">
              <h3 className="text-lg font-semibold text-slate-800 text-center">
                Add subject
              </h3>
            </div>
            <div className="px-6 py-4">
              <label className="mb-1 ml-3 block text-sm font-semibold text-slate-700">
                Select Subject
              </label>
              <select
                className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition-all duration-200 focus:border-indigo-500 focus:outline-none focus:ring-3 focus:ring-indigo-200 focus:ring-opacity-50 hover:border-slate-400"
                value={selectedSubject}
                onChange={(e) => {
                  setAddSelectSubjectId(e.target.value)
                }}
              >
                <option value="">-- Choose a Subject --</option>
                {allSubject.map((items) => (
                  <option key={items.subjectId} value={items.subjectId}>
                    {`${items.subjectCode} - ${items.subjectName}`}
                  </option>
                ))}
              </select>
            </div>
            <div className="border-t border-slate-200 px-6 py-4">
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setOpenSubjectMenu(false)
                    setSelectedSubject(null)
                    setAddSelectSubjectId(null)
                    setAllSubject([])
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow focus:outline-none focus:ring-2 focus:ring-slate-300"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    handleAddSubject()
                  }}
                  className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                  disabled={!addSelectSubjectId}>
                  Add subject
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="flex justify-end items-center mb-6">
      <button
        onClick={() => 
          setOpenSubjectMenu(true)
        }
        className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add subject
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
                    <div className="flex justify-start items-center">
                      <button
                      onClick={() => handleDeleteFaculty(subject.id)}
                          className="bg-white">
                          <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                      </button>
                      <div>{subject.facultyId}</div>
                    </div> : 
                    <button
                      onClick={() => {
                        setOpenFacultyMenu(true)
                        setSelectedSubjectId(subject.id)
                      }}
                      className="bg-blue-100 hover:bg-blue-300 py-2 px-4 rounded-lg mr-3 flex justify-center items-center gap-2 text-black text-xs font-semibold border">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                      <span>Assign</span>
                    </button>}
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