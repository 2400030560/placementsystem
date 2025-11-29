import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Pages/Login';
import SignUp from './Pages/SignUp';
import StudentHome from './pages/StudentHome';
import EmployerHome from './Pages/EmployerHome';
import OfficerHome from './Pages/OfficerHome';

import './App.css'; // Import your styling

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/student" element={<StudentHome />} />
        <Route path="/employer" element={<EmployerHome />} />
        <Route path="/officer" element={<OfficerHome />} />
      </Routes>
    </Router>
  );
}

export default App;