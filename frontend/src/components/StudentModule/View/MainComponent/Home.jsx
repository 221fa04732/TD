import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import ErrorPage from '../../../OtherComponent/Error' 
import Loader from '../../../OtherComponent/Loader'
import Footer from "../../../OtherComponent/Footer";
const BASE_URL = process.env.REACT_APP_BASE_URL;


const Home = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [studentUsername, setStudentUsername] = useState(null);
  const [assignedCourses, setAssignedCourses] = useState([]);

  useEffect(() => {
    const userState = localStorage.getItem('userState');
    if(userState){
      setStudentUsername(JSON.parse(userState).username)
    }
  }, []);

  const fetchStudentProfile = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${BASE_URL}/api/student/info/${studentUsername}`
      );
      fetchAssignedCourses(response.data.result[0].section);  
    } 
    catch (err) {
      setError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (studentUsername){
      fetchStudentProfile()
    }
  }, [studentUsername]);


  const fetchAssignedCourses = async (sectionId) => {
    try{
      const response = await axios.get(
        `${BASE_URL}/api/student/classroom/${sectionId}`
      );
      setAssignedCourses(response.data.result);
    } 
    catch (err) {
      setError(true)
    } 
    finally {
      setLoading(false);
    }
  };

  const quickLinks = [
    { 
      to: "http://172.16.63.7:9080", 
      imgSrc: "/image/cdot_logo.png", 
      imgAlt: "CDOT Logo", 
      text: "Live Content from server 1" 
    },
    { 
      to: "http://172.16.63.8:9080", 
      imgSrc: "/image/cdot_logo.png", 
      imgAlt: "CDOT Logo", 
      text: "Live Content from server 2" 
    },
    { 
      to: "http://172.16.63.9:9080", 
      imgSrc: "/image/cdot_logo.png", 
      imgAlt: "CDOT Logo", 
      text: "Live Content from server 3" 
    },
    { 
      to: "http://192.168.10.202/studentindex/mann-ki-baat", 
      imgSrc: "/image/maan_ki_baat.png", 
      imgAlt: "Mann ki Baat Logo",
      text: "Mann ki Baat" 
    },
    { 
      to: "http://192.168.10.230", 
      imgSrc: "/image/vinsat.png", 
      imgAlt: "V-INSAT Logo", 
      text: "V-INSAT" 
    },
    { 
      to: "http://192.168.10.202/studentindex/campus-radio", 
      imgSrc: "/image/campus_radio.png", 
      imgAlt: "Campus Radio Logo",
      text: "Campus Radio" 
    }
  ];

  if(loading){
    return(<Loader />)
  }

  if(!studentUsername || error){
    return(<ErrorPage />)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 mb-8">
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Welcome to Student Portal
            </h1>
            <p className="text-lg text-blue-100">
              Empowering students with learning resources and tools for academic success
            </p>
            <div className="mt-16 flex flex-wrap gap-4 justify-center">
              {studentUsername && (
                <>
                  <span className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    {studentUsername}
                  </span>
                  <span className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Enrolled Courses: {assignedCourses.length}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
        <section className="mb-12">
          <div className="flex items-end justify-between mb-2">
            <h2 className="text-2xl font-bold text-slate-900">Enrolled Courses</h2>
          </div>
          {assignedCourses.length === 0 ? (
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl border-2 border-dashed border-slate-300 p-12 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-700 mb-2">No courses enrolled yet</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                You haven't been enrolled in any courses yet. Please contact your academic advisor.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assignedCourses.map((course, index) => (
                <Link to={`/studentindex/explore-material/${course.classroomId}`}
                  key={index}
                  className="flex items-start group rounded-xl border border-slate-200 p-6 hover:scale-105 bg-green-50/40 no-underline">
                  <svg className="w-8 h-8 text-green-600 mr-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <div className="flex flex-col">
                    <h3 className="font-bold text-lg text-slate-800 group-hover:text-green-700 mb-2">
                      {course.subjectName}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-600">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-sm font-medium">Code: {course.subjectCode}</span>
                    </div>
                  </div>
                </Link>
              ))}  
              <Link 
                to="/studentindex/explore-more"
                className="flex items-start group rounded-xl border-2 border-dashed border-slate-300 p-6 hover:scale-105 hover:border-green-400 hover:bg-green-50/40 transition-all duration-300 no-underline">
                <div className="w-8 h-8 flex items-center justify-center text-green-600 mr-6">
                  <svg 
                    className="w-10 h-10 transition-transform duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24">
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-bold text-lg text-slate-800 group-hover:text-green-700 mb-2">
                    Explore More Materials
                  </h3>
                  <div className="flex items-center gap-2 text-slate-600">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/>
                    </svg>
                    <span className="text-sm font-medium">Browse all available courses</span>
                  </div>
                </div>
              </Link>
            </div>
          )}
        </section>
        <section className="mb-12">
          <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold text-slate-900">Quick Links</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickLinks.map((link, index) => (
              <a key={index}
                href={link.to}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-slate-300 rounded-lg transition-all duration-300 hover:-translate-y-1 p-6 no-underline hover:bg-blue-50/50">
                <div className="flex items-center gap-8">
                  <img 
                    src={link.imgSrc} 
                    alt={link.imgAlt} 
                    className="w-12 h-12" 
                  />  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-800">
                      {link.text}
                    </h3>
                  </div>
                  <svg className="w-5 h-5 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Home;