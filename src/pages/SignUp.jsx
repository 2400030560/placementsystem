import React, { useState } from 'react';
import './Auth.css';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Student');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    alert(`Signed as ${role}`);

    // You can redirect or store data here
  };

  return (
    <div className="auth-container">
      <h1>Placement Interaction System</h1>
      <h2>Placement Management System</h2>
      <p>Access your placement portal</p>

      <div className="auth-form">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option>Student</option>
          <option>Employer</option>
          <option>Placement Officer</option>
        </select>
        <input
          type="password"
          placeholder="Confirm your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button onClick={handleSignUp}>Sign Up</button>
      </div>
    </div>
  );
}