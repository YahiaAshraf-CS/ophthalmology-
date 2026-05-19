import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Stethoscope } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    departmentCode: '',
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    type: 'Consultation'
  });
  
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/departments`);
        if (response.ok) {
          const data = await response.json();
          setDepartments(data);
        }
      } catch (err) {
        console.error("Failed to fetch departments");
      }
    };
    fetchDepartments();
  }, []);

  useEffect(() => {
    if (formData.departmentCode) {
      const fetchDoctors = async () => {
        try {
          const response = await fetch(`${API_BASE_URL}/doctors?department=${formData.departmentCode}`);
          if (response.ok) {
            const data = await response.json();
            setDoctors(data);
          }
        } catch (err) {
          console.error("Failed to fetch doctors");
        }
      };
      fetchDoctors();
    } else {
      setDoctors([]);
    }
  }, [formData.departmentCode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/appointments/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to book appointment');
      
      setSuccess(true);
      setFormData({ departmentCode: '', doctorId: '', appointmentDate: '', appointmentTime: '', type: 'Consultation' });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] p-8 font-sans">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-[#1a365d] p-6 text-white">
          <h2 className="text-2xl font-bold flex items-center">
            <Calendar className="mr-3 h-6 w-6" />
            Book New Appointment
          </h2>
          <p className="text-blue-200 mt-2">Select a department and doctor to schedule your visit</p>
        </div>

        <div className="p-8">
          {error && <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg">{error}</div>}
          {success && <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg">Appointment booked successfully!</div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Stethoscope className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    name="departmentCode"
                    value={formData.departmentCode}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa]"
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept.Department_Code} value={dept.Department_Code}>{dept.Department_Name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Doctor</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    name="doctorId"
                    value={formData.doctorId}
                    onChange={handleChange}
                    disabled={!formData.departmentCode}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa] disabled:opacity-50"
                    required
                  >
                    <option value="">Select Doctor</option>
                    {doctors.map(doc => (
                      <option key={doc.Doctor_ID} value={doc.Doctor_ID}>Dr. {doc.Name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    name="appointmentDate"
                    value={formData.appointmentDate}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Clock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="time"
                    name="appointmentTime"
                    value={formData.appointmentTime}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa]"
                    required
                  />
                </div>
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Visit Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa]"
                >
                  <option value="Consultation">New Consultation</option>
                  <option value="Follow-up">Follow-up</option>
                  <option value="Emergency">Emergency</option>
                </select>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#1a365d] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#152c4d] transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Booking...' : 'Confirm Appointment'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;