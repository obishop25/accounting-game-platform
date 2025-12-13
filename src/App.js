import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import InstructorLogin from './components/instructor/Login';
import InstructorDashboard from './components/instructor/Dashboard';
import JoinGame from './components/student/JoinGame';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route 
            path="/instructor/login" 
            element={<InstructorLogin onLogin={() => setIsAuthenticated(true)} />} 
          />
          <Route 
            path="/instructor/dashboard" 
            element={
              isAuthenticated ? <InstructorDashboard /> : <Navigate to="/instructor/login" />
            } 
          />
          <Route path="/" element={<JoinGame />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
