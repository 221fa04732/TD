import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  const location = useLocation();

  // Get the base path dynamically for different user roles
  const getBasePath = (pathname) => {
    if (pathname.startsWith('/studentindex')) return '/studentindex';
    if (pathname.startsWith('/facultyindex')) return '/facultyindex';
    return '';
  };

  const basePath = getBasePath(location.pathname);

  const footerLinks = {
    'Quick Links': [
      { name: 'Home', path: `${basePath}` },
      { name: 'Contact Us', path: `${basePath}/contact` },
      { name: 'About', path: `${basePath}/about` },
      { name: 'Events', path: `${basePath}/events` }
    ],
    'Support': [
      { name: 'Help Center', path: `${basePath}/help` },
      { name: 'FAQs', path: `${basePath}/faqs` },
      { name: 'Feedback', path: `${basePath}/feedback` }
    ],
    'Legal': [
      { name: 'Terms of Service', path: `${basePath}/terms` },
      { name: 'Privacy Policy', path: `${basePath}/privacy` },
      { name: 'Cookie Policy', path: `${basePath}/cookies` }
    ]
  };

  const socialLinks = [
    { icon: faFacebook, url: 'https://www.facebook.com/vignanuniversity', color: 'hover:text-blue-600' },
    { icon: faTwitter, url: 'https://twitter.com/Vignanuniv', color: 'hover:text-blue-400' },
    { icon: faInstagram, url: 'https://www.instagram.com/vignanuniversity/', color: 'hover:text-pink-500' },
    { icon: faLinkedin, url: 'https://www.linkedin.com/school/vignan-university/', color: 'hover:text-blue-700' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Vignan University
              </h3>
            </div>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Transforming education through innovative technology and personalized learning experiences.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-400 ${social.color} transition-colors duration-300 transform hover:scale-110`}
                >
                  <FontAwesomeIcon icon={social.icon} className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-lg font-semibold mb-4 text-white border-b border-gray-700 pb-2">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-white transition-colors duration-300 text-sm hover:translate-x-1 transform inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      {/* Newsletter Section */}
      <div className="py-6 mt-12 border-t border-gray-800">
        <div className="max-w-2xl mx-auto">
          <div className="text-center">
            <h4 className="text-xl font-bold text-white mb-3">Join Our Newsletter</h4>
            <p className="text-gray-300 mb-6">
              Stay updated with our latest news and exclusive offers
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
              />
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-2 rounded-lg font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto p-6">
          <div className="flex justify-between items-center">
            <p className="text-gray-400 text-sm text-center md:text-left">
              &copy; 2025 Vignan University. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <span className="text-gray-400 text-sm">Follow us:</span>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-400 ${social.color} transition-colors duration-300`}
                  >
                    <FontAwesomeIcon icon={social.icon} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;