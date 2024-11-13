import axios from 'axios'
import { useNavigate } from 'react-router-dom';


const Logout = ({ token, setToken, setStore }) => {
	const navigate = useNavigate();

  const logout = () => {
    axios.post('http://localhost:5005/admin/auth/logout', {}, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(function (response) {
      localStorage.removeItem('token');
      setToken(null);
      setStore(null);
      navigate('/login');
    })
    .catch(function (error) {
      console.log(error);
      alert(error.response.data.error);
    });
  }

  return <button onClick={logout}>Logout</button>;
}

export default Logout