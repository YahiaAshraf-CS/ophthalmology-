import React, { useState, useEffect } from 'react';
import { Users, Clock, Edit3, Settings, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const DoctorDashboard = () => {
  const [doctorData, setDoctorData] = useState({
    doctorName: '',
    department: '',
    stats: { todayPatients: 0, workingHours: 0 },
    todayAppointments: []
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDoctorData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/doctor/dashboard`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setDoctorData(data);
        }
      } catch (error) {
        console.error("Error fetching doctor data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDoctorData();
  }, []);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#fafafa] text-[#1a365d] font-bold">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col md:flex-row font-sans">
      <aside className="w-full md:w-64 bg-[#1a365d] text-white p-6 shadow-xl flex flex-col">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-wider">OphthaCare</h2>
          <p className="text-sm text-blue-200 mt-1">Doctor Portal</p>
        </div>
        <nav className="space-y-2 flex-1">
          <Link to="/doctor-dashboard" className="flex items-center space-x-3 bg-[#152c4d] p-3 rounded-lg transition-colors">
            <Clock className="h-5 w-5" />
            <span>Today's Schedule</span>
          </Link>
          <a href="#" className="flex items-center space-x-3 hover:bg-[#152c4d] p-3 rounded-lg transition-colors">
            <Users className="h-5 w-5" />
            <span>My Patients</span>
          </a>
          <Link to="/write-prescription" className="flex items-center space-x-3 hover:bg-[#152c4d] p-3 rounded-lg transition-colors">
            <Edit3 className="h-5 w-5" />
            <span>Write Prescription</span>
          </Link>
          <a href="#" className="flex items-center space-x-3 hover:bg-[#152c4d] p-3 rounded-lg transition-colors">
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </a>
        </nav>
        <div className="mt-auto">
          <Link to="/login" className="flex items-center space-x-3 text-red-300 hover:text-red-100 p-3 transition-colors">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{doctorData.doctorName}</h1>
            <p className="text-gray-500">{doctorData.department} Overview</p>
          </div>
          <Link to="/write-prescription" className="bg-[#1a365d] text-white px-6 py-2.5 rounded-lg hover:bg-[#152c4d] transition-colors shadow-sm font-medium">
            New Prescription
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="p-3 bg-blue-50 text-[#1a365d] rounded-lg">
              <Users className="h-8 w-8" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Appointments Today</p>
              <h3 className="text-lg font-bold text-gray-800">{doctorData.stats.todayPatients} Patients</h3>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="p-3 bg-green-50 text-green-700 rounded-lg">
              <Clock className="h-8 w-8" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Working Hours</p>
              <h3 className="text-lg font-bold text-gray-800">{doctorData.stats.workingHours} Hrs / Week</h3>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800">Today's Appointments</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-6 py-3 font-medium">Time</th>
                  <th className="px-6 py-3 font-medium">Patient Name</th>
                  <th className="px-6 py-3 font-medium">Visit Type</th>
                  <th className="px-6 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {doctorData.todayAppointments.length > 0 ? (
                  doctorData.todayAppointments.map((apt, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-[#1a365d]">{apt.time}</td>
                      <td className="px-6 py-4">{apt.patientName}</td>
                      <td className="px-6 py-4">{apt.type}</td>
                      <td className="px-6 py-4">
                        <button className="text-sm bg-blue-50 text-[#1a365d] px-4 py-1 rounded hover:bg-blue-100 transition-colors">
                          Examine
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">No appointments for today</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DoctorDashboard;