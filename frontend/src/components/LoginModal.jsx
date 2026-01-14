import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
const BASE_URL = process.env.REACT_APP_BASE_URL;

const LoginPage = () => {
  const [selectedRole, setSelectedRole] = useState('student');
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loader, setLoader] = useState(false)
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  const roleConfig = {
    student: {
      title: 'Student Login',
      usernameLabel: 'Registration Number',
      usernamePlaceholder: 'Enter your registration number',
      passwordPlaceholder: 'Enter your password',
      bgColor: 'bg-blue-500',
      textColor: 'text-blue-500',
      borderColor: 'border-blue-500'
    },
    faculty: {
      title: 'Faculty Login',
      usernameLabel: 'Faculty Code',
      usernamePlaceholder: 'Enter your faculty code',
      passwordPlaceholder: 'Enter your password',
      bgColor: 'bg-green-500',
      textColor: 'text-green-500',
      borderColor: 'border-green-500'
    },
    admin: {
      title: 'Admin Login',
      usernameLabel: 'Admin ID',
      usernamePlaceholder: 'Enter your admin ID',
      passwordPlaceholder: 'Enter your password',
      bgColor: 'bg-red-500',
      textColor: 'text-red-500',
      borderColor: 'border-red-500'
    }
  };

  useEffect(()=>{
    window.scroll({
      top : 0,
      behavior : 'smooth'
    },[])
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setFormData({ username: '', password: '' });
  };

  const handleSubmit = async(e) => {
    console.log(BASE_URL)
    e.preventDefault();
    setLoader(true)
    setError(false)
    try{
      const res = await axios.post(`${BASE_URL}/api/login`,{
         username : formData.username, 
         password : formData.password, 
         role : selectedRole
      });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userState', JSON.stringify({ 
          username: res.data.username, 
          role: res.data.role 
      }));
      const targetMap = {
        'student': '/studentindex',
        'admin': '/adminindex',
        'faculty': '/facultyindex'
      };
      const targetPath = targetMap[res.data.role] || '/';
      navigate(targetPath);
      window.location.reload()
    }
    catch(e){
      window.alert('error while login')
      setError(true);
    }
    finally{
      setLoader(false)
    }
  };

  const currentConfig = roleConfig[selectedRole];

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          
          {/* Left Section - Role Selection */}
          <div className="w-full md:w-1/3 bg-gradient-to-b from-gray-800 to-gray-900 p-8">
            <h2 className="text-2xl font-bold text-white text-center mb-8">Select Role</h2>
            
            <div className="space-y-4">
              {/* Student Option */}
              <div
                className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                  selectedRole === 'student'
                    ? 'bg-blue-500 text-white transform scale-105 shadow-lg'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                }`}
                onClick={() => handleRoleChange('student')}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-lg">Student</span>
                  {selectedRole === 'student' && (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>

              {/* Faculty Option */}
              <div
                className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                  selectedRole === 'faculty'
                    ? 'bg-green-500 text-white transform scale-105 shadow-lg'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                }`}
                onClick={() => handleRoleChange('faculty')}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-lg">Faculty</span>
                  {selectedRole === 'faculty' && (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>

              {/* Admin Option */}
              <div
                className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                  selectedRole === 'admin'
                    ? 'bg-red-500 text-white transform scale-105 shadow-lg'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                }`}
                onClick={() => handleRoleChange('admin')}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-lg">Admin</span>
                  {selectedRole === 'admin' && (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>
            </div>

            {/* Go Back Link */}
            <div className="mt-8 pt-6 border-t border-gray-600">
              <Link 
                to="/" 
                className="flex items-center justify-center text-gray-300 hover:text-white transition-colors duration-300"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Return to Home
              </Link>
            </div>
          </div>

          {/* Right Section - Login Form */}
          <div className="w-full md:w-2/3 p-8">
            <div className="max-w-md mx-auto">
              {/* Header with colored border */}
              <div className={`pl-4 mb-8`}>
                <h2 className="text-3xl font-bold text-gray-800">{currentConfig.title}</h2>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Username Field */}
                <div>
                  <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
                    {currentConfig.usernameLabel}
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder={currentConfig.usernamePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    required
                  />
                </div>

                {/* Password Field */}
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder={currentConfig.passwordPlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
                    required
                  />
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className={`w-full ${currentConfig.bgColor} text-white py-3 px-4 rounded-lg font-semibold hover:opacity-90 transform hover:scale-105 transition-all duration-300 shadow-lg`}
                >{loader ? 'Please Wait' : 'Login'}</button>
              </form>

              {/* Registration Link - Only for Students */}
              {selectedRole === 'student' && (
                <div className="mt-2 ">
                  <p className="text-center text-gray-700">
                    Don't have an account?{' '}
                    <Link 
                      to="/register" 
                      className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-colors duration-300">
                      register here
                    </Link>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;