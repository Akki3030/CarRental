import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaServer, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { Car } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-dark text-gray-300 pt-20 pb-10 overflow-hidden border-t border-gray-800">
      {/* Abstract Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-[-10%] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none translate-y-1/4"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Top Newsletter Section */}
        {/* <div className="flex flex-col lg:flex-row justify-between items-center bg-gray-900/50 backdrop-blur-md border border-gray-800 p-8 lg:p-12 rounded-3xl mb-16 shadow-2xl">
          <div className="mb-6 lg:mb-0 lg:w-1/2">
            <h3 className="text-3xl font-bold text-white mb-2 tracking-wide">Stay Updated.</h3>
            <p className="text-gray-400">Subscribe to our newsletter for the latest hosting insights, deals, and tech news.</p>
          </div>
          <div className="w-full lg:w-1/2 flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full sm:w-2/3 bg-gray-800/80 border border-gray-700 text-white px-6 py-4 rounded-full focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder-gray-500"
            />
            <button className="w-full sm:w-1/3 bg-primary hover:bg-indigo-600 text-white font-medium px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div> */}

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <Link to="/" className="flex items-center gap-3 mb-6 group cursor-pointer w-fit">
              
              <h2 className="sm:text-4xl text-3xl font-bold mb-2 flex justify-center items-center gap-2">
          <span className="text-blue-500"><Car className='w-12 h-12' /></span><span className='text-white'>Featured Cars</span>
        </h2>
            </Link>
            <p className="text-gray-400 mb-8 leading-relaxed">
             Your trusted partner for premium car rentals. Experience the freedom of the road with our quality Vehicles and exceptional service.            </p>
            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-6 tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Our Cars', 'About Us', 'Contact', 'Terms & Conditions'].map((item, i) => (
                <li key={i}>
                  <Link to="#" className="text-gray-400 hover:text-primary transition-colors duration-200 flex items-center gap-2 group w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0"></span>
                    <span className="transform -translate-x-3 group-hover:translate-x-0 transition-transform duration-300">{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-6 tracking-wider text-sm">Services</h4>
            <ul className="space-y-4">
              {['Economy Cars', 'Luxury Vehicles', 'SUVs & Trucks', 'Electric Cars', 'Long-term Rentals'].map((item, i) => (
                <li key={i}>
                  <Link to="#" className="text-gray-400 hover:text-primary transition-colors duration-200 flex items-center gap-2 group w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0"></span>
                    <span className="transform -translate-x-3 group-hover:translate-x-0 transition-transform duration-300">{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h4 className="text-white font-bold mb-6 tracking-wider text-sm">CONTACT US</h4>
            <div className="space-y-5">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <FaMapMarkerAlt className="text-primary hover:text-white cursor-pointer group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h5 className="text-white font-medium mb-1">Headquarters</h5>
                  <p className="text-gray-400 text-sm">123 Tech Boulevard, Innovation Park<br/>San Francisco, CA 94107</p>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <FaEnvelope className="text-primary hover:text-white cursor-pointer group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h5 className="text-white font-medium mb-1">Email Us</h5>
                  <p
                   className="text-gray-400 text-sm hover:text-primary cursor-pointer transition-colors"
                  >support@carrental.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <FaPhoneAlt className="text-primary hover:text-white cursor-pointer group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h5 className="text-white font-medium mb-1">Call Us</h5>
                  <p className="text-gray-400 text-sm">1-800-CAR-RENT (24/7 Support)</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800/80 flex flex-col md:flex-row justify-between items-center gap-4">   
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} CarRental. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer;