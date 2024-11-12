import { Link } from 'react-router-dom';
import Logout from './Logout';

function Nav ({ token, setToken }) {
  return (
    <header className="flex justify-between items-center bg-blue-400">
      <ul className="flex items-center gap-12 font-semibold text-base">
        {token ? (
          <>
            <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
              <Link to="/dashboard" className="block w-full h-full">Dashboard</Link>  
            </li>
            <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
              <Logout token={token} setToken={setToken} className="block w-full h-full" />
            </li>
          </>
        ) : (
          <>
            <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
              <Link to="/register" className="block w-full h-full">Register</Link>
            </li>
            <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
              <Link to="/login" className="block w-full h-full">Login</Link>  
            </li>
          </>
        )}
      </ul>
    </header>
  )
}

export default Nav