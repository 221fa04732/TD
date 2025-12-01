import { Link } from "react-router-dom";

const Header = ({ isLoggedIn }) => {
  return (
    <header className="fixed top-0 h-14 w-full bg-blue-100 text-white shadow-md flex justify-between items-center px-6 z-50">
      <img
        src="/image/logo.svg"
        alt="Logo"
        className="h-10 object-contain"
      />
      <div className="flex items-center justify-center h-full">
        {isLoggedIn && <Link to='/profile'>
          <img src="/image/boy.png" alt="img" className="min-h-8 min-w-8 max-h-8 max-w-8 rounded-full mr-4 cursor-pointer" />
        </Link>}
        {isLoggedIn ? <Link to="/logout" className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-md no-underline">Logout</Link> : <Link className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-md hover:bg-blue-100 transition no-underline" to='/login-model'>Login</Link>}
      </div>
    </header>
  );
};

export default Header;
