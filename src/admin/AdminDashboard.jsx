import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Stethoscope, Building, DollarSign, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const AdminDashboard = () => {
  const [adminData, setAdminData] = useState({
    stats: { totalDoctors: 0, registeredPatients: 0, availableRooms: '', todayRevenue: 0 },
    departments: []
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setAdminData(data);
        }
      } catch (error) {
        console.error("Error fetching admin data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#fafafa] text-[#1a365d] font-bold">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col md:flex-row font-sans">
      <aside className="w-full md:w-64 bg-[#1a365d] text-white p-6 shadow-xl flex flex-col">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-wider">OphthaCare</h2>
          <p className="text-sm text-blue-200 mt-1">Admin Portal</p>
        </div>
        <nav className="space-y-2 flex-1">
          <Link to="/admin-dashboard" className="flex items-center space-x-3 bg-[#152c4d] p-3 rounded-lg transition-colors">
            <LayoutDashboard className="h-5 w-5" />
            <span>Overview</span>
          </Link>
          <Link to="/admin/manage-doctors" className="flex items-center space-x-3 hover:bg-[#152c4d] p-3 rounded-lg transition-colors">
            <Stethoscope className="h-5 w-5" />
            <span>Manage Doctors</span>
          </Link>
          <a href="#" className="flex items-center space-x-3 hover:bg-[#152c4d] p-3 rounded-lg transition-colors">
            <Building className="h-5 w-5" />
            <span>Departments & Rooms</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-[#152c4d] p-3 rounded-lg transition-colors">
            <DollarSign className="h-5 w-5" />
            <span>Financials</span>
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
            <h1 className="text-2xl font-bold text-gray-800">System Administration</h1>
            <p className="text-gray-500">Manage hospital resources and staff</p>
          </div>
          <Link to="/admin/manage-doctors" className="bg-[#1a365d] text-white px-6 py-2.5 rounded-lg hover:bg-[#152c4d] transition-colors shadow-sm font-medium">
            + Add New Doctor
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm mb-1">Total Doctors</p>
            <h3 className="text-2xl font-bold text-gray-800">{adminData.stats.totalDoctors}</h3>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm mb-1">Registered Patients</p>
            <h3 className="text-2xl font-bold text-gray-800">{adminData.stats.registeredPatients}</h3>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm mb-1">Available Rooms</p>
            <h3 className="text-2xl font-bold text-gray-800">{adminData.stats.availableRooms}</h3>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm mb-1">Today's Revenue</p>
            <h3 className="text-2xl font-bold text-green-600">${adminData.stats.todayRevenue}</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800">Department Overview</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-6 py-3 font-medium">Code</th>
                  <th className="px-6 py-3 font-medium">Department Name</th>
                  <th className="px-6 py-3 font-medium">Chairman ID</th>
                  <th className="px-6 py-3 font-medium">Staff Count</th>
                  <th className="px-6 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {adminData.departments.length > 0 ? (
                  adminData.departments.map((dept, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium">{dept.code}</td>
                      <td className="px-6 py-4">{dept.name}</td>
                      <td className="px-6 py-4">#{dept.chairmanId}</td>
                      <td className="px-6 py-4">{dept.staffCount} Doctors</td>
                      <td className="px-6 py-4">
                        <button className="text-[#1a365d] hover:underline text-sm font-medium">Edit</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No departments found</td>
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

export default AdminDashboard;