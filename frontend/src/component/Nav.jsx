import { Link, useLocation } from 'react-router-dom';
import Logout from './Logout';

function Nav ({ token, setToken, setStore }) {
  const location = useLocation();
  // Dont display Navbar on presentation slides
  if (location.pathname.includes('/presentation') || location.pathname === '/') {
    return null;
  }

  return (
    <header className="flex justify-between items-center bg-blue-400">
      <ul className="flex items-center gap-12 font-semibold text-base">
        {token ? (
          <>  
            <Link to="/dashboard">
              <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">Dashboard</li>
            </Link>
            <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
              <Logout token={token} setToken={setToken} setStore={setStore} className="block w-full h-full" />
            </li>
          </>
        ) : (
          <>
            <Link to="/">
              <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">Home</li>
            </Link>
            <Link to="/register">
              <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer ">Register</li>
            </Link>
            <Link to="/login">
              <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">Login</li>
            </Link>
          </>
        )}
      </ul>
    </header>
  )
}

export default Nav