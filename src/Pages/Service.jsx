import React from 'react';
import { Car, Wrench, Shield, Clock, Map, PhoneCall } from 'lucide-react';

const Service = () => {
  const services = [
    {
      icon: <Car className="w-8 h-8 text-blue-600" />,
      title: "Wide Range of Cars",
      description: "Choose from our extensive fleet of well-maintained vehicles, from compact cars to luxury SUVs."
    },
    {
      icon: <Wrench className="w-8 h-8 text-blue-600" />,
      title: "Regular Maintenance",
      description: "All our vehicles undergo strict maintenance checks to ensure your safety and comfort on the road."
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "Comprehensive Insurance",
      description: "Drive with peace of mind knowing that all our rentals come with comprehensive insurance coverage."
    },
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      title: "24/7 Availability",
      description: "Our services are available around the clock to meet your travel needs anytime, anywhere."
    },
    {
      icon: <Map className="w-8 h-8 text-blue-600" />,
      title: "GPS Navigation",
      description: "Never get lost again. We offer GPS navigation systems in all our rental cars."
    },
    {
      icon: <PhoneCall className="w-8 h-8 text-blue-600" />,
      title: "Customer Support",
      description: "Our dedicated support team is always ready to assist you with any inquiries or issues."
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Our <span className="text-blue-600">Services</span></h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide top-notch car rental services to make your journey comfortable, safe, and memorable.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 group">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                {React.cloneElement(service.icon, { className: 'w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300' })}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Service;
