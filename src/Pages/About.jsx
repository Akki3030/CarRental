import React from 'react';
import { Users, Award, TrendingUp } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">About <span className="text-blue-600">Us</span></h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your trusted partner in premium car rentals, delivering exceptional journeys since 2010.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000" 
              alt="Luxury Car on the road" 
              className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Redefining Your Travel Experience</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              We started with a simple vision: to make car rental a seamless, enjoyable experience. Today, we are proud to be a leading car rental service provider, offering a diverse fleet of high-quality vehicles.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Whether you need a compact car for city driving or a spacious SUV for a family road trip, we have the perfect vehicle for you. Our commitment to quality, safety, and customer satisfaction sets us apart.
            </p>
            
            <div className="flex gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors duration-300 shadow-lg shadow-blue-200">
                Explore Fleet
              </button>
              <button className="bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold py-3 px-8 rounded-xl transition-colors duration-300">
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Stats / Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-blue-50 p-8 rounded-2xl text-center">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-4xl font-extrabold text-blue-600 mb-2">10k+</h3>
            <p className="text-gray-700 font-medium">Happy Customers</p>
          </div>
          <div className="bg-blue-50 p-8 rounded-2xl text-center">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Award className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-4xl font-extrabold text-blue-600 mb-2">15+</h3>
            <p className="text-gray-700 font-medium">Years of Experience</p>
          </div>
          <div className="bg-blue-50 p-8 rounded-2xl text-center">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-4xl font-extrabold text-blue-600 mb-2">500+</h3>
            <p className="text-gray-700 font-medium">Vehicles in Fleet</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
