import React, { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import axios from 'axios';
import { BrowserRouter, Navigate, useLocation, Routes, Route, Link, useNavigate } from 'react-router-dom';

import Register from './page/Register';
import Login from './page/Login';
import Dashboard from './page/Dashboard';
import Deck from './page/Deck';
import Logout from './component/Logout';

function App() {

  	const [token, setToken] = useState(null);
	// const [store, setStore] = useState(null);
  	const navigate = useNavigate();
	const location = useLocation();

	React.useEffect(() => {
		if (token != null) {
			setToken(localStorage.getItem('token'))
		}
	}, [])

	const handleNewToken = (newToken) => {
		localStorage.setItem('token', newToken);
		setToken(newToken);
		navigate('/dashboard')
	}

//   useEffect(() => {
//     if (token) {
//       axios.get('http://localhost:5005/store', {
//         headers: { Authorization: `Bearer ${token}` }
//       })
//       .then(response => {
//         setStore(response.data.store);
//       })
//       .catch(error => {
//         alert(error.response.data.error);
//       });
//     }  }, [token]);

	React.useEffect(() => {
		if (token && ['/login', '/register'].includes(location.pathname)) navigate('/dashboard');
		if (!token && !(['/login', '/register'].includes(location.pathname))) navigate('/login');
	}, [token, location.pathname])

  
  return (
    <>
			<div>
					{token ? (
					<>
							<Link to="/dashboard">Dashboard</Link>
					</>
					) : (
					<>
							<Link to="/register">Register</Link>
							&nbsp;&nbsp;
							<Link to="/login">Login</Link>
					</>
					)}
			</div>
			<Routes>
					<Route path="/" element={<Navigate to="/register" />} />
					<Route path="/dashboard" element={<Dashboard token={token} />} />
					<Route path="/deck/:deckid" element={<Deck token={token} />} />
					<Route path="/register" element={<Register token={setToken} handleSuccess={handleNewToken} />} />
					<Route path="/login" element={<Login token={setToken} handleSuccess={handleNewToken} />} />
			</Routes>
			{token && (
					<>
					<hr />
					<Logout token={token} setToken={setToken} />
					</>
			)}
    </>
  );
}

export default App;
