import React, { useState, useEffect } from 'react';
import { Calendar, FileText, CreditCard, Activity, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const PatientDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    patientName: '',
    stats: { nextAppointment: '-', activePrescriptions: 0, duePayments: 0 },
    appointments: []
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/patient/dashboard`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setDashboardData(data);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#fafafa] text-[#1a365d] font-bold">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col md:flex-row font-sans">
      <aside className="w-full md:w-64 bg-[#1a365d] text-white p-6 shadow-xl flex flex-col">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-wider">OphthaCare</h2>
        </div>
        <nav className="space-y-2 flex-1">
          <Link to="/patient-dashboard" className="flex items-center space-x-3 bg-[#152c4d] p-3 rounded-lg transition-colors">
            <Activity className="h-5 w-5" />
            <span>Dashboard</span>
          </Link>
          <Link to="/book-appointment" className="flex items-center space-x-3 hover:bg-[#152c4d] p-3 rounded-lg transition-colors">
            <Calendar className="h-5 w-5" />
            <span>Book Appointment</span>
          </Link>
          <a href="#" className="flex items-center space-x-3 hover:bg-[#152c4d] p-3 rounded-lg transition-colors">
            <FileText className="h-5 w-5" />
            <span>Prescriptions</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-[#152c4d] p-3 rounded-lg transition-colors">
            <CreditCard className="h-5 w-5" />
            <span>Payments</span>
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
            <h1 className="text-2xl font-bold text-gray-800">Welcome back, {dashboardData.patientName}</h1>
            <p className="text-gray-500">Here is a summary of your health records</p>
          </div>
          <Link to="/book-appointment" className="bg-[#1a365d] text-white px-6 py-2.5 rounded-lg hover:bg-[#152c4d] transition-colors shadow-sm font-medium">
            Book Appointment
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="p-3 bg-blue-50 text-[#1a365d] rounded-lg">
              <Calendar className="h-8 w-8" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Next Appointment</p>
              <h3 className="text-lg font-bold text-gray-800">{dashboardData.stats.nextAppointment}</h3>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="p-3 bg-green-50 text-green-700 rounded-lg">
              <FileText className="h-8 w-8" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Active Prescriptions</p>
              <h3 className="text-lg font-bold text-gray-800">{dashboardData.stats.activePrescriptions} Files</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="p-3 bg-orange-50 text-orange-700 rounded-lg">
              <CreditCard className="h-8 w-8" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Due Payments</p>
              <h3 className="text-lg font-bold text-gray-800">${dashboardData.stats.duePayments}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800">Recent Appointments</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Doctor</th>
                  <th className="px-6 py-3 font-medium">Department</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {dashboardData.appointments.length > 0 ? (
                  dashboardData.appointments.map((apt, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">{apt.date}</td>
                      <td className="px-6 py-4">{apt.doctorName}</td>
                      <td className="px-6 py-4">{apt.department}</td>
                      <td className="px-6 py-4">
                        <span className={`py-1 px-3 rounded-full text-sm ${apt.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">No recent appointments found</td>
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

export default PatientDashboard;