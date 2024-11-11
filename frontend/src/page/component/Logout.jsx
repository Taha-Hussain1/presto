import axios from 'axios'
import { useNavigate } from 'react-router-dom';


const Logout = ({ token, setToken }) => {
	const navigate = useNavigate();

  const logout = () => {
    console.log({
      headers: { Authorization: `Bearer ${token}` }
    });
    axios.post('http://localhost:5005/admin/auth/logout', {}, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(function (response) {
      localStorage.removeItem('token');
      setToken(null);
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