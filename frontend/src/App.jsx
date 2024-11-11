import React, { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import axios from 'axios';
import { BrowserRouter, Navigate, Routes, Route, Link } from 'react-router-dom';
import Register from './page/Register';
import Login from './page/Login';
import Logout from './component/Logout';

const Dashboard = function () {
  return <>dashboard</>;
};

function App() {

  const [token, setToken] = useState(null);

  React.useEffect(() => {
    if (localStorage.getItem('token') !== null) {
      console.log('localStorage.getItem("token")', localStorage.getItem('token'));
      setToken(localStorage.getItem('token'));
    }
  }, []);
  
  return (
    <>
      <BrowserRouter>
        <div>
          {token ? (
            <>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              &nbsp;&nbsp;
              <Link to="/dashboard">Dashboard</Link>
            </>
          )}
        </div>
        <Routes>
          <Route path="/" element={<Navigate to="/register" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<Register setTokenFn={setToken} />} />
          <Route path="/login" element={<Login setTokenFn={setToken} />} />
        </Routes>
        {token && (
          <>
            <hr />
            <Logout token={token} setToken={setToken} />
          </>
        )}

      </BrowserRouter>
    </>
  );
}

export default App;
