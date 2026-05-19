import React, { useState, useEffect } from 'react';
import { UserPlus, Search, Building } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    ssn: '', name: '', sex: 'M', birthdate: '', degree: '',
    eyeSpecialization: '', majorScientificArea: '', departmentCode: ''
  });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/admin/doctors`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setDoctors(data);
      }
    } catch (err) {
      console.error("Failed to fetch doctors");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/admin/doctors`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchDoctors();
        setFormData({ ssn: '', name: '', sex: 'M', birthdate: '', degree: '', eyeSpecialization: '', majorScientificArea: '', departmentCode: '' });
      }
    } catch (err) {
      console.error("Failed to add doctor");
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] p-8 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-fit">
          <div className="bg-[#1a365d] p-6 text-white">
            <h2 className="text-xl font-bold flex items-center">
              <UserPlus className="mr-2 h-5 w-5" />
              Add New Doctor
            </h2>
          </div>
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-[#fafafa]" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SSN</label>
              <input type="text" name="ssn" value={formData.ssn} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-[#fafafa]" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select name="sex" value={formData.sex} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-[#fafafa]">
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Birthdate</label>
                <input type="date" name="birthdate" value={formData.birthdate} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-[#fafafa]" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Degree</label>
              <input type="text" name="degree" value={formData.degree} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-[#fafafa]" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
              <input type="text" name="eyeSpecialization" value={formData.eyeSpecialization} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-[#fafafa]" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Dept Code</label>
              <input type="number" name="departmentCode" value={formData.departmentCode} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-[#fafafa]" required />
            </div>
            <button type="submit" className="w-full bg-[#1a365d] text-white py-2.5 rounded-lg font-medium hover:bg-[#152c4d] transition-colors mt-4">
              Add Doctor
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <h3 className="text-lg font-bold text-gray-800">Hospital Medical Staff</h3>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input type="text" placeholder="Search doctors..." className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:border-[#1a365d]" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white text-gray-600 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-medium">Name</th>
                  <th className="px-6 py-4 font-medium">Degree</th>
                  <th className="px-6 py-4 font-medium">Specialization</th>
                  <th className="px-6 py-4 font-medium">Dept</th>
                  <th className="px-6 py-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {isLoading ? (
                  <tr><td colSpan="5" className="text-center py-8 text-gray-500">Loading staff...</td></tr>
                ) : doctors.length > 0 ? (
                  doctors.map((doc, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">{doc.Name}</td>
                      <td className="px-6 py-4 text-gray-500">{doc.Degree}</td>
                      <td className="px-6 py-4 text-[#1a365d] bg-blue-50/50">{doc.Eye_Specialization}</td>
                      <td className="px-6 py-4">
                        <span className="flex items-center text-sm text-gray-600">
                          <Building className="h-4 w-4 mr-1 text-gray-400" />
                          Code: {doc.Department_Code}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-red-600 hover:text-red-800 text-sm font-medium">Remove</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5" className="text-center py-8 text-gray-500">No doctors registered yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ManageDoctors;