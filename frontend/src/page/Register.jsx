import { useState } from 'react';
import axios from 'axios';
import TextInput from '../component/TextInput';
import AuthButton from '../component/AuthButton';
import AuthContainer from '../component/AuthContainer';

function Register({ token, handleSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMessage, setErrorMessage] = useState(''); 


  const register = (event) => {
    event.preventDefault(); 
    axios.post('http://localhost:5005/admin/auth/register', {
      email: email,
      password: password,
      name: name,
    })
      .then((response) => {
        handleSuccess(response.data.token);
      })
      .catch((error) => {
        setErrorMessage(error.response.data.error); 
      });
  }
  return (
    <AuthContainer>
      <h2 className="text-2xl font-semibold text-center text-gray-700">Register</h2>
      <form onSubmit={register} className="space-y-4">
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
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-600">Name</label>
          <TextInput
            type="name"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>
        <AuthButton type="submit">
          Register
        </AuthButton>
      </form>
      {errorMessage && (
        <p className="text-red-500 text-sm mt-4">{errorMessage}</p> 
      )}
    </AuthContainer>
  );
}

export default Register;
