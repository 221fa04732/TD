import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../../Css/Home.css";

const Home = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [classRoom, setClassRoom] = useState([]);
  const [classroomLoading, setClassroomLoading] = useState(false);
  
  const userState = localStorage.getItem('userState');
  const facultyId = userState ? JSON.parse(userState).username : null;

  const fetchClassroom = async () => {
    if (!facultyId) return;
    
    setClassroomLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/faculty/classroom/${facultyId}`);
      setClassRoom(res.data.result || []);
    } catch (e) {
      console.error('Error fetching classroom:', e);
      setError("Failed to load classroom data");
    } finally {
      setClassroomLoading(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClassroom();
  }, [facultyId]);

  const facultyFeatures = [
    { path: "/facultyindex/update", label: "Update Course", icon: "✏️" },
    { path: "/facultyindex/livechannel", label: "Live Channel", icon: "📡" },
    { path: "/facultyindex/live-channel-program-guide", label: "Program Guide", icon: "🔄" },
    { path: "/facultyindex/fetch-subject-for-question", label: "Add Question", icon: "❓" },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl shadow-xl p-8 mb-8">
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Welcome to Faculty Portal
            </h1>
            <p className="text-lg text-blue-100">
              Empowering educators to shape the future through innovative teaching and management tools
            </p>
            <div className="mt-16 flex flex-wrap gap-4 justify-center">
              <span className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Faculty ID: {facultyId}
              </span>
              <span className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Assigned Classes: {classRoom.length}
              </span>
            </div>
          </div>
        </div>

        {/* Assigned Classes Section */}
        <section>
          <div className="flex items-end justify-between mb-6">
            <div className="flex flex-col justify-center items-start">
              <h2 className="text-2xl font-bold text-slate-900">My Assigned Classes</h2>
              <p className="text-slate-600">Subjects and sections you are currently teaching</p>
            </div>
            {classRoom.length > 0 && (
              <span className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-800">
                {classRoom.length} Active {classRoom.length === 1 ? 'Class' : 'Classes'}
              </span>
            )}
          </div>

          {classroomLoading ? (
            <div className="text-center py-12">
              <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-500">Loading your classes...</p>
            </div>
          ) : classRoom.length === 0 ? (
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl border-2 border-dashed border-slate-300 p-12 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-700 mb-2">No classes assigned yet</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                You haven't been assigned to any classes yet. Please contact your administrator.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {classRoom.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <Link
                      to={`/facultyindex/classroom/${item.id}`}
                      className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Manage
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>

                  <h3 className="font-bold text-lg text-slate-800 group-hover:text-blue-700 mb-2">
                    {item.subjectName || "No Subject Name"}
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-slate-600">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-sm font-medium">Code: {item.subjectCode || "N/A"}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-slate-600">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-sm font-medium">Section: {item.sectionName || "No Section"}</span>
                    </div>

                    {item.subjectCredits && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm font-medium">{item.subjectCredits} Credits</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

         {/* Quick Access Features */}
        <section className="my-12">
          <div className="flex items-center justify-between mb-2````">
            <h2 className="text-2xl font-bold text-slate-900">Quick Access</h2>
            <div className="text-sm text-slate-500">
              All your teaching tools in one place
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facultyFeatures.map((feature, index) => (
              <Link
                to={feature.path}
                key={index}
                className="group bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-3xl mb-4">{feature.icon}</div>
                    <h3 className="font-semibold text-slate-800 group-hover:text-indigo-600 mb-2">
                      {feature.label}
                    </h3>
                  </div>
                  <svg className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Home;