import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PatientDashboard from './pages/PatientDashboard';
import BookAppointment from './pages/BookAppointment';
import DoctorDashboard from './pages/DoctorDashboard';
import WritePrescription from './pages/WritePrescription';
import AdminDashboard from './admin/AdminDashboard';
import ManageDoctors from './admin/ManageDoctors';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        <Route path="/write-prescription" element={<WritePrescription />} />
        
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/manage-doctors" element={<ManageDoctors />} />
      </Routes>
    </Router>
  );
}

export default App;