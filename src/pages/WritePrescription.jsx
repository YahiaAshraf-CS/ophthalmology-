import React, { useState } from 'react';
import { FileEdit, User, Hash, FileText } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

const WritePrescription = () => {
  const [formData, setFormData] = useState({
    patientId: '',
    startDate: '',
    endDate: '',
    timesPerDay: '',
    dose: '',
    directions: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/prescriptions/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to save prescription');
      
      setIsError(false);
      setMessage('Prescription saved and issued to patient successfully.');
      setFormData({ patientId: '', startDate: '', endDate: '', timesPerDay: '', dose: '', directions: '' });
    } catch (err) {
      setIsError(true);
      setMessage(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] p-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-[#1a365d] p-6 text-white flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold flex items-center">
              <FileEdit className="mr-3 h-6 w-6" />
              Write Prescription
            </h2>
            <p className="text-blue-200 mt-2">Issue medication instructions for your patient</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-blue-200">Date</p>
            <p className="font-medium">{new Date().toISOString().split('T')[0]}</p>
          </div>
        </div>

        <div className="p-8">
          {message && (
            <div className={`mb-6 p-4 rounded-lg ${isError ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Patient ID</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Hash className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="number"
                    name="patientId"
                    value={formData.patientId}
                    onChange={handleChange}
                    placeholder="Enter Patient ID"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Times Per Day</label>
                <input
                  type="number"
                  name="timesPerDay"
                  value={formData.timesPerDay}
                  onChange={handleChange}
                  placeholder="e.g., 3"
                  className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dose / Medication Name</label>
                <input
                  type="text"
                  name="dose"
                  value={formData.dose}
                  onChange={handleChange}
                  placeholder="e.g., 500mg Amoxicillin"
                  className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa]"
                  required
                />
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Directions & Notes</label>
                <div className="relative">
                  <div className="absolute top-3 left-3 pointer-events-none">
                    <FileText className="h-5 w-5 text-gray-400" />
                  </div>
                  <textarea
                    name="directions"
                    value={formData.directions}
                    onChange={handleChange}
                    rows="4"
                    placeholder="e.g., Take after meals. Avoid driving after using eye drops."
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-[#1a365d] focus:border-[#1a365d] bg-[#fafafa]"
                    required
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#1a365d] text-white py-3 px-8 rounded-lg font-medium hover:bg-[#152c4d] transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Saving...' : 'Submit Prescription'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default WritePrescription;