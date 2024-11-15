import { useState } from 'react';
import axios from 'axios';
import TextInput from '../component/TextInput';
import AuthButton from '../component/AuthButton';
import AuthContainer from '../component/AuthContainer';

function Login({ token, handleSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); 
  const [errorMessage, setErrorMessage] = useState(''); 

  const login = (e) => {
    e.preventDefault();
    setLoading(true);
    axios.post('http://localhost:5005/admin/auth/login', {
      email: email,
      password: password,
    })
    .then(function (response) {
      handleSuccess(response.data.token);
      setLoading(false);
    })
    .catch(function (error) {
      setErrorMessage(error.response.data.error); 
      setLoading(false);
    });
  }

  return (
      <AuthContainer>
        <h2 className="text-2xl font-semibold text-center text-gray-700">Login</h2>
        <form onSubmit={login} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-600">Email</label>
            <TextInput
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-600">Password</label>
            <TextInput
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <AuthButton type="submit" disabled = {loading}>
            {loading ? 'Logging in...' : 'Login'}
          </AuthButton>
        </form>
        {errorMessage && (
        <p className="text-red-500 text-sm mt-4">{errorMessage}</p> // Display error message
        )}
      </AuthContainer>
  );
}

export default Login;
