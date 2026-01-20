import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Loader from '../OtherComponent/Loader';
import ErrorPage from '../OtherComponent/Error';
import axios from 'axios'
import { 
  faUsers, 
  faUser,
  faBook,
  faGraduationCap,
  faUniversity,
  faCalendarAlt,
  faVideo,
  faPlus,
  faLayerGroup,  
  faColumns,       
  faChalkboardTeacher,
  faBuilding  
} from '@fortawesome/free-solid-svg-icons';
import Footer from '../OtherComponent/Footer';
const BASE_URL = process.env.REACT_APP_BASE_URL;


const AdminDashboard = () => {
  const [data, setAdminData] = useState(null)
  const [loader, setLoader] = useState(true)
  const [error, setError] = useState(false)

  const location = useLocation();
  const currentPath = location.pathname.endsWith('/') 
    ? location.pathname.slice(0, -1) 
    : location.pathname;

  const getBasePath = (pathname) => {
    if (pathname.startsWith('/studentindex')) return '/studentindex';
    if (pathname.startsWith('/facultyindex')) return '/facultyindex';
    if (pathname.startsWith('/adminindex')) return '/adminindex';
    return '';
  };

  const basePath = getBasePath(currentPath);

  const fetchData = async() => {
    setLoader(true)
    setError(false)
    try {
        const res = await axios.get(`${BASE_URL}/api/admin/admin-dashboard`)
        setAdminData(res.data)
    }
    catch(e) {
        setError(true)
    }
    finally {
        setLoader(false)
    }
  }

  useEffect(() => {
    fetchData();
  }, [])

  if(loader) {
    return <Loader />
  }

  if(error || !data) {
    return <ErrorPage />
  }

  const stats = [
    { 
      title: 'Total Faculty Members', 
      value: data.faculty[0][0]['COUNT(*)'],
      icon: faUsers, 
      color: 'bg-purple-500',
    },
    { 
      title: 'Total Students Joined', 
      value: data.users[0][0]['COUNT(*)'],
      icon: faGraduationCap, 
      color: 'bg-orange-500',
    },
    { 
      title: 'Total Branches', 
      value: data.branch[0][0]['COUNT(*)'],
      icon: faUniversity, 
      color: 'bg-blue-500',
    },
    { 
      title: 'Total Courses', 
      value: data.courses[0][0]['COUNT(*)'],
      icon: faBook, 
      color: 'bg-green-500',
    },
    { 
      title: 'Total Subjects Offered', 
      value: data.subjects[0][0]['COUNT(*)'],
      icon: faBook, 
      color: 'bg-red-500',
    },
    { 
      title: 'Total Batches', 
      value: data.batches[0][0]['COUNT(*)'],
      icon:  faLayerGroup,  
      color: 'bg-yellow-500',
    },
    { 
      title: 'Total Section', 
      value: data.section[0][0]['COUNT(*)'],
      icon: faColumns, 
      color: 'bg-emerald-500',
    },
    { 
      title: 'Total Classroom', 
      value: data.classroom[0][0]['COUNT(*)'],
      icon: faChalkboardTeacher, 
      color: 'bg-fuchsia-500',
    },
    { 
      title: 'Total NPTEL Videos', 
      value: data.nptel_videos[0][0]['COUNT(*)'], 
      icon: faVideo, 
      color: 'bg-indigo-500',
    },
    { 
      title: 'Total VFSTR Videos', 
      value: data.vfstr_video[0][0]['COUNT(*)'],
      icon: faBuilding, 
      color: 'bg-stone-500',
    },
  ];

  const quickActions = [
    { 
      title: 'Manage Programs', 
      icon: faBook, 
      color: 'bg-blue-100 text-blue-600',
      path: `${basePath}/courses`
    },
    { 
      title: 'Manage Disciplines', 
      icon: faUniversity, 
      color: 'bg-green-100 text-green-600',
      path: `${basePath}/branches`
    },
    { 
      title: 'Manage Semesters', 
      icon: faCalendarAlt, 
      color: 'bg-purple-100 text-purple-600',
      path: `${basePath}/semesters`
    },
    { 
      title: 'Manage Courses', 
      icon: faBook, 
      color: 'bg-orange-100 text-orange-600',
      path: `${basePath}/subjects`
    },
    {
      title: 'Manage Classroom',
      icon: faPlus,
      color: 'bg-yellow-100 text-yellow-600',
      path: `${basePath}/manage-classroom`
    },
    { 
      title: 'Manage Faculty', 
      icon: faUser, 
      color: 'bg-red-100 text-red-600',
      path: `${basePath}/faculty-registration`
    },
    { 
      title: 'Manage Students', 
      icon: faUsers, 
      color: 'bg-indigo-100 text-indigo-600',
      path: `${basePath}/students`
    },
    { 
      title: 'Manage Local Content', 
      icon: faBuilding, 
      color: 'bg-stone-100 text-stone-600',
      path: `${basePath}/local-content`
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 w-full">
            <div className="text-2xl font-bold text-gray-900 w-full text-center">Admin Dashboard</div>
          </div>
        </div>
      </header>
      <div className="flex">
        <main className="flex-1 w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="rounded-lg shadow-sm border border-gray-200 bg-blue-50 hover:bg-white hover:scale-105 px-4 pt-3">
                <div className="h-full flex items-start justify-between">
                  <div className='h-full flex flex-col justify-between items-between'> 
                    <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                    <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} w-8 h-8 rounded-lg flex items-center justify-center`}>
                    <FontAwesomeIcon icon={stat.icon} className="text-white w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="my-16">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-4 gap-4">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    to={action.path}
                    className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-colors duration-200 no-underline"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.color} mb-2`}>
                      <FontAwesomeIcon icon={action.icon} className="w-5 h-5" />
                    </div>
                    <div className="font-medium text-gray-700 text-center">{action.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default AdminDashboard;