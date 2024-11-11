import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login({ token, handleSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const navigate = useNavigate();

  const login = () => {
    axios.post('http://localhost:5005/admin/auth/login', {
      email: email,
      password: password,
    })
    .then(function (response) {
      handleSuccess(response.data.token);
    })
    .catch(function (error) {
      alert(error.response.data.error);
    });
  }

  return (
    <>
      <h2 className='font-bold'>Login</h2>
      Email:
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <br />
      Password:
      <input
        type="text"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <br />
      <button onClick={login}>Login</button>
    </>
  );
}

export default Login;
