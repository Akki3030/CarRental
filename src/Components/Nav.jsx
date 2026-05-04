import React, { useState } from 'react';
import { FaBars, FaTimes, FaCar } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();
    const [showMenu, setShowMenu] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Cars', path: '/cars' },
        { name: 'Service', path: '/service' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="fixed w-full top-0 z-50 backdrop-blur-md bg-white/40 border-b border-gray-200/50 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-24">
                <div className="flex items-center justify-between h-20">

                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-2 group z-50">
                        <div className="p-2 bg-primary/10 rounded group-hover:bg-primary/20 transition-colors duration-300">
                            <FaCar className="text-2xl text-primary" />
                        </div>
                        <span className="text-2xl font-bold text-dark group-hover:text-primary transition-colors duration-300">
                            CarRental
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium transition-all duration-300 hover:text-primary relative group ${location.pathname === link.path ? 'text-primary' : 'text-gray-500'
                                    }`}
                            >
                                {link.name}
                                {/* Animated Underline */}
                                <span className={`absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'group-hover:w-full'}`}></span>
                            </Link>
                        ))}
                    </div>

                    {/* Right Section (Desktop Auth) */}
                    <div className="hidden md:flex items-center gap-5">
                        <Link
                            to="/login"
                            className="text-sm font-semibold cursor-pointer border border-gray-400 rounded-full px-6 py-2.5 text-gray-600 hover:text-dark transition-colors"
                        >
                            Login
                        </Link>
                        <Link
                            to="/register"
                            className="px-6 py-2.5 rounded-full bg-primary text-white text-sm font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all duration-300"
                        >
                            Sign Up
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle Button */}
                    <div className="md:hidden z-50 flex items-center">
                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            className="text-2xl text-dark focus:outline-none p-2"
                        >
                            {showMenu ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay & Drawer */}
            <div
                className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${showMenu ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={() => setShowMenu(false)}
            ></div>

            <div
                className={`fixed top-0 right-0 h-screen w-64 bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${showMenu ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col mt-24 px-6 space-y-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={() => setShowMenu(false)}
                            className={`text-lg font-semibold transition-colors duration-300 ${location.pathname === link.path ? 'text-primary' : 'text-gray-700 hover:text-primary'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <hr className="border-gray-100 my-4" />

                    <div className="flex flex-col space-y-4">
                        <Link
                            to="/login"
                            onClick={() => setShowMenu(false)}
                            className="text-center py-2 border border-gray-400 hover:bg-primary hover:text-white cursor-pointer rounded-full text-gray-700 font-semibold transition-colors duration-300"
                        >
                            Login
                        </Link>
                        <Link
                            to="/register"
                            onClick={() => setShowMenu(false)}
                            className="text-center px-6 py-3 rounded-full bg-primary text-white font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 w-full"
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
