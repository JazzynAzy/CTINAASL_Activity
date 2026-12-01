import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/SignIn.css';
import API_ENDPOINT from '../config/config';
import axios from 'axios';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');   // feedback text
  const [messageType, setMessageType] = useState(''); // 'success' | 'error'
  const [loading, setLoading] = useState(false);

  const handle_submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try { //http:localhost:8000/api/users/login 
      const result = await axios.post(`${API_ENDPOINT}/users/login`, {
        email,
        password
      });

      if (result.data.success) {
        setMessageType('success');
        setMessage(result.data.message || 'Sign-in successful. Welcome!');
        alert(`Login successful for: \n\nEmail : ${email}\nPassword: ${password}`);
      } else {
        setMessageType('error');
        setMessage(result.data.message || 'Invalid email or password. Try Again.');
        alert(`Login failed for: \n\nEmail : ${email}\nPassword: ${password}\n\nReason: ${result.data.message || 'Invalid email or password. Try Again.'}`);
      }

    } catch (error) {
      setMessageType('error');
      setMessage('Unable to connect to the server. Please try again later.');
      alert.apply(`Error during sign-in: ${error.message}`);

    } finally {
      setLoading(false);
    }
  };






  return (
    <section className="sign-in-page">
      <h3 className="sign-in-title">Sign In</h3>

      {message && (
        <div className={`feedback ${messageType}`} role="alert">
          {message}
        </div>
      )}

      <form className="signIn-form" onSubmit={handle_submit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="form-control"
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            className="form-control"
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={loading} onClick={(event) => handle_submit(event)}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

        <p className="sign-up-link">
          Don't have an account?
        </p>
        <br></br>

       <Link className="sign-up-button" to="/signup">
          Sign Up
        </Link>
    </section>
  )
}

export default SignIn;
