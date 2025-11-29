import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Student');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (role === 'Student') navigate('/student');
    else if (role === 'Employer') navigate('/employer');
    else if (role === 'Placement Officer') navigate('/officer');
  };

  return (
    <div className="auth-container">
      <h1>Placement Interaction System</h1>
      <h2>Placement Management System</h2>
      <p>Access your placement portal</p>

      <div className="auth-form">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option>Student</option>
          <option>Employer</option>
          <option>Placement Officer</option>
        </select>
        <button onClick={handleLogin}>Login</button>
      </div>

      <div className="demo-accounts">
        <h4>Demo accounts:</h4>
        <p>Admin: admin@university.edu</p>
        <p>Student: john@student.edu</p>
        <p>Employer: hr@techcorp.com</p>
        <p>Office: jane@university.edu</p>
      </div>
    </div>
  );
}