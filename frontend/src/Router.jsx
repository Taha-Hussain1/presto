import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css'

import LandingPage from './page/LandingPage';
import Register from './page/Register';
import Login from './page/Login';
import Dashboard from './page/Dashboard';
import Presentation from './page/Presentation';
import Nav from './component/Nav';

function App() {

  const [token, setToken] = useState(localStorage.getItem('token'));
  const [store, setStore] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNewToken = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    navigate('/dashboard')
  }

  useEffect(() => {
    if (token) {
      axios.get('http://localhost:5005/store', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(response => {
          setStore(response.data.store);
        })
        .catch(error => {
          alert(error.response.data.error);
        });
    }  }, [token]);

  React.useEffect(() => {
    if (!token && !(['/', '/login', '/register'].includes(location.pathname))) navigate('/');
    if (token && ['/login', '/register'].includes(location.pathname)) navigate('/dashboard');
  }, [token, location.pathname])

  
  return (
    <> 
      <div>
        <Nav token={token} setToken={setToken} setStore={setStore} />
      </div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard token={token} store={store} setStore={setStore} />} />
        <Route path="/presentation/:presentationid" element={<Presentation token={token} store={store} setStore={setStore} />} />
        <Route path="/register" element={<Register token={setToken} handleSuccess={handleNewToken} />} />
        <Route path="/login" element={<Login token={setToken} handleSuccess={handleNewToken} />} />
      </Routes>
    </>
  );
}

export default App;
