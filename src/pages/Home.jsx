import React from 'react';
import { Eye, Calendar, Shield, Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#fafafa] font-sans flex flex-col">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <Eye className="h-8 w-8 text-[#1a365d]" />
              <span className="text-2xl font-bold text-[#1a365d] tracking-tight">OphthaCare</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-600 hover:text-[#1a365d] font-medium transition-colors">Services</a>
              <a href="#" className="text-gray-600 hover:text-[#1a365d] font-medium transition-colors">Doctors</a>
              <a href="#" className="text-gray-600 hover:text-[#1a365d] font-medium transition-colors">About Us</a>
              <a href="#" className="text-gray-600 hover:text-[#1a365d] font-medium transition-colors">Contact</a>
            </nav>
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-[#1a365d] font-medium hover:text-[#152c4d] transition-colors">
                Login
              </Link>
              <Link to="/signup" className="bg-[#1a365d] text-white px-5 py-2.5 rounded-lg hover:bg-[#152c4d] font-medium transition-colors shadow-sm">
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative bg-blue-50 py-20 lg:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-extrabold text-[#1a365d] mb-6 leading-tight">
                Advanced Eye Care for a Brighter Tomorrow
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-10">
                Experience world-class ophthalmology services with our expert doctors. We provide comprehensive eye care using state-of-the-art technology.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Link to="/signup" className="w-full sm:w-auto bg-[#1a365d] text-white px-8 py-4 rounded-xl hover:bg-[#152c4d] font-bold text-lg transition-colors shadow-lg flex items-center justify-center">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link to="/login" className="w-full sm:w-auto bg-white text-[#1a365d] border-2 border-[#1a365d] px-8 py-4 rounded-xl hover:bg-gray-50 font-bold text-lg transition-colors shadow-sm text-center">
                  Patient Portal
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 opacity-10 pointer-events-none">
            <Eye className="w-96 h-96 text-[#1a365d]" />
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-[#1a365d] mb-4">Why Choose OphthaCare?</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">We are dedicated to providing the highest quality of eye care with compassion and expertise.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="bg-[#fafafa] p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <Activity className="h-7 w-7 text-[#1a365d]" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Modern Equipment</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our facility is equipped with the latest diagnostic and surgical technology to ensure precise treatment.
                </p>
              </div>

              <div className="bg-[#fafafa] p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                  <Shield className="h-7 w-7 text-green-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Expert Specialists</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our team consists of highly trained and experienced ophthalmologists dedicated to your vision health.
                </p>
              </div>

              <div className="bg-[#fafafa] p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                  <Calendar className="h-7 w-7 text-orange-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Easy Scheduling</h3>
                <p className="text-gray-600 leading-relaxed">
                  Book your appointments seamlessly through our digital portal and avoid long waiting times.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1a365d] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Eye className="h-6 w-6 text-blue-300" />
              <span className="text-xl font-bold tracking-tight">OphthaCare</span>
            </div>
            <p className="text-blue-200 max-w-sm">
              Providing exceptional eye care services. Your vision is our priority.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-blue-200">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Patient Login</Link></li>
              <li><Link to="/signup" className="hover:text-white transition-colors">Book Appointment</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-blue-200">
              <li>123 Medical Center Blvd</li>
              <li>contact@ophthalmology.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-blue-800 text-center text-blue-300 text-sm">
          &copy; {new Date().getFullYear()} OphthaCare Hospital System. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;