import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Loader from "./OtherComponent/Loader";
import Footer from "./OtherComponent/Footer";

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [rolePath, setRolePath] = useState("/");
  const [imageLoaded, setImageLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = () => {
    const token = localStorage.getItem("token");
    const userState = localStorage.getItem("userState");
    
    const loggedIn = !!(token && userState);
    setIsLoggedIn(loggedIn);
    
    if (loggedIn && userState) {
      try {
        const { role } = JSON.parse(userState);
        const paths = {
          student: "/studentindex",
          faculty: "/facultyindex",
          admin: "/adminindex"
        };
        const targetPath = paths[role] || "/";
        setRolePath(targetPath);
        
        // Automatically redirect if user is logged in
        navigate(targetPath);
      } catch (e) {
        console.error("Invalid userState in localStorage");
      }
    }
  };

  const handleGetStarted = () => {
    navigate("/login-model");
  };

  const features = [
    {
      icon: "📚",
      title: "Comprehensive Courses",
      description: "Access a wide range of courses across various disciplines with expert-curated content and interactive materials."
    },
    {
      icon: "👥",
      title: "Interactive Learning",
      description: "Engage with instructors and peers through discussion forums, live sessions, and collaborative projects."
    },
    {
      icon: "📊",
      title: "Progress Tracking",
      description: "Monitor your learning journey with detailed analytics, performance metrics, and personalized insights."
    },
    {
      icon: "💻",
      title: "Flexible Learning",
      description: "Learn at your own pace with 24/7 access to course materials and mobile-friendly platform."
    },
    {
      icon: "🏆",
      title: "Certification",
      description: "Earn recognized certificates and badges to showcase your skills and achievements."
    },
    {
      icon: "💬",
      title: "Expert Support",
      description: "Get dedicated support from instructors and mentors throughout your learning journey."
    }
  ];

  const stats = [
    { 
      number: "50K+", 
      label: "Active Students",
      icon: "👨‍🎓",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      number: "500+", 
      label: "Courses",
      icon: "📖",
      color: "from-purple-500 to-pink-500"
    },
    { 
      number: "95%", 
      label: "Completion Rate",
      icon: "✅",
      color: "from-green-500 to-emerald-500"
    },
    { 
      number: "24/7", 
      label: "Support Available",
      icon: "🛟",
      color: "from-orange-500 to-red-500"
    }
  ];

  if (isLoggedIn) {
    return(<Loader />)
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 bg-gradient-to-r from-gray-900 to-blue-900 relative overflow-hidden h-[600px]">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        <div className="h-full flex flex-col justify-center items-center">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 mt-12">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-white mb-12 max-w-2xl mx-auto text-center">
            Join our community of learners and unlock your potential with our comprehensive digital education platform.
          </p>
          
          <div className="flex justify-center">
            <button 
              onClick={handleGetStarted}
              className="bg-white text-blue-600 px-12 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl"
            >
              Get Started Now
            </button>
          </div>

          <div className="mt-8">
            <p className="text-blue-300 text-sm">
              No credit card required • Free trial available • Cancel anytime
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="group text-center p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl transform group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-br from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium text-sm lg:text-base">
                  {stat.label}
                </div>
                <div className={`mt-4 w-8 h-1 bg-gradient-to-r ${stat.color} rounded-full mx-auto transform group-hover:scale-x-150 transition-transform duration-300`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Experience the next generation of digital learning with features designed for your success
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform group-hover:scale-x-150 transition-transform duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;