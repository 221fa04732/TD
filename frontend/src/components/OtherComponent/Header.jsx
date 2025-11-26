import { Link } from "react-router-dom";

const Header = ({ isLoggedIn }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-blue-100 text-white shadow-md flex justify-between items-center px-6 z-50">
      <img
        src="/image/logo.svg"
        alt="Logo"
        className="h-10 object-contain"
      />

      <ul className="flex items-center">
        {!isLoggedIn && (
          <li className="">
            <button
              className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-md hover:bg-blue-100 transition"
              data-bs-toggle="modal"
              data-bs-target="#loginModal"
            >
              Login
            </button>
          </li>
        )}

        {isLoggedIn && (
          <li>
            <Link
              to="/logout"
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-md no-underline">Logout
            </Link>
          </li>
        )}
      </ul>
    </header>
  );
};

export default Header;
