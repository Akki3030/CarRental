import React, { useState, useMemo } from 'react';
import { FaSearch, FaStar, FaMapMarkerAlt, FaGasPump, FaUsers, FaSnowflake, FaTachometerAlt, FaCheck, FaFilter, FaThLarge, FaList, FaHeart, FaDollarSign } from 'react-icons/fa';
import { Share2 } from "lucide-react";
import toyotacorolla from '../assets/ToyotaCorolla.jpg';
import AUdiA4Images from '../assets/Audi_A4.jpg';
import VolkswagenPolo from '../assets/volkswagen-polo.jpg';
import hyundaiImage from '../assets/hyundai-i20.jpg';
import HondaCRV from '../assets/honda-cr-v.jpg';
import MarutiSwift from '../assets/Maruti-Swift.avif';
import BMW5Series from '../assets/BMW 5 Series.jpg';
import MahindraXUV700 from '../assets/Mahindra XUV700.avif';
import TataNexon from '../assets/nexon.avif';
import MercedesBenzCClass from '../assets/Mercedes-Benz C-Class.jpg';
import KiaSonet from '../assets/kia-sonet.jpg';
import SkodaRapid from '../assets/Skoda_Rapid.jpg';

const CarImage = ({ src, alt, className = "" }) => {
    const isEmoji = typeof src === 'string' && src.length <= 5 && !src.includes('/');
    return isEmoji ? (
        <div className={`flex items-center justify-center bg-gray-100 w-full h-full ${className}`}>
            <span className="text-7xl group-hover:scale-110 transition-transform duration-500 drop-shadow-md">{src}</span>
        </div>
    ) : (
        <img 
            src={src} 
            alt={alt} 
            className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${className}`} 
        />
    );
};

const Cars = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [viewType, setViewType] = useState('grid');
    const [selectedFilters, setSelectedFilters] = useState({
        type: 'all',
        priceRange: [0, 200],
        seats: 'all',
        transmission: 'all',
        fuelType: 'all',
        features: []
    });
    const [sortBy, setSortBy] = useState('popular');
    const [selectedCar, setSelectedCar] = useState(null);
    const [compareList, setCompareList] = useState([]);

    const allCars = [
        {
            id: 1,
            name: 'Hyundai i20',
            type: 'economy',
            price: 29,
            image: hyundaiImage,
            fuel: '5.2L/100km',
            seats: 5,
            transmission: 'Manual',
            ac: true, rating: 4.5,
            reviews: 284,
            features: ['WiFi', 'Bluetooth'],
            description: 'Perfect for city driving'
        },
        {
            id: 2,
            name: 'Toyota Corolla',
            type: 'sedan', price: 49,
            image: toyotacorolla,
            fuel: '6.0L/100km',
            seats: 5, transmission: 'Automatic',
            ac: true,
            rating: 4.7,
            reviews: 521,
            features: ['WiFi', 'Bluetooth', 'Cruise Control'],
            description: 'Reliable and comfortable'
        },
        {
            id: 3,
            name: 'Honda CR-V',
            type: 'suv',
            price: 59,
            image: HondaCRV,
            fuel: '7.5L/100km',
            seats: 7,
            transmission: 'Automatic',
            ac: true,
            rating: 4.6,
            reviews: 342,
            features: ['WiFi', 'Bluetooth', 'Sunroof'],
            description: 'Spacious and powerful'
        },
        {
            id: 4,
            name: 'Maruti Swift',
            type: 'economy',
            price: 24,
            image: MarutiSwift,
            fuel: '4.5L/100km',
            seats: 5,
            transmission: 'Manual',
            ac: true, rating: 4.3,
            reviews: 198, features: ['Bluetooth'],
            description: 'Budget-friendly option'
        },
        {
            id: 5,
            name: 'BMW 5 Series',
            type: 'luxury',
            price: 89,
            image: BMW5Series,
            fuel: '8.5L/100km',
            seats: 5,
            transmission: 'Automatic',
            ac: true,
            rating: 4.9,
            reviews: 267,
            features: ['WiFi', 'Bluetooth', 'Sunroof', 'Cruise Control', 'Premium Sound'], description: 'Luxury at its finest'
        },
        {
            id: 6,
            name: 'Mahindra XUV700',
            type: 'suv',
            price: 69,
            image: MahindraXUV700,
            fuel: '8.0L/100km',
            seats: 7,
            transmission: 'Automatic',
            ac: true,
            rating: 4.8,
            reviews: 456,
            features: ['WiFi', 'Bluetooth', 'Sunroof', 'Cruise Control'],
            description: 'Modern family SUV'
        },
        {
            id: 7,
            name: 'Tata Nexon',
            type: 'suv',
            price: 39,
            image: TataNexon,
            fuel: '6.5L/100km',
            seats: 5,
            transmission: 'Manual',
            ac: true,
            rating: 4.4,
            reviews: 312,
            features: ['Bluetooth', 'Cruise Control'],
            description: 'Compact and nimble'
        },
        {
            id: 8,
            name: 'Mercedes-Benz C-Class',
            type: 'luxury',
            price: 99,
            image: MercedesBenzCClass,
            fuel: '7.2L/100km',
            seats: 5,
            transmission: 'Automatic',
            ac: true,
            rating: 4.9,
            reviews: 189,
            features: ['WiFi', 'Bluetooth', 'Sunroof', 'Cruise Control', 'Premium Sound'],
            description: 'Pure elegance'
        },
        {
            id: 9,
            name: 'Kia Sonet',
            type: 'suv',
            price: 44,
            image: KiaSonet,
            fuel: '7.0L/100km',
            seats: 5,
            transmission: 'Automatic',
            ac: true,
            rating: 4.5,
            reviews: 298,
            features: ['WiFi', 'Bluetooth', 'Cruise Control'],
            description: 'Stylish compact SUV'
        },
        {
            id: 10,
            name: 'Skoda Rapid',
            type: 'sedan',
            price: 39,
            image: SkodaRapid,
            fuel: '5.8L/100km',
            seats: 5,
            transmission: 'Manual',
            ac: true,
            rating: 4.6,
            reviews: 267,
            features: ['Bluetooth', 'Cruise Control'],
            description: 'European engineering'
        },
        {
            id: 11,
            name: 'Volkswagen Polo',
            type: 'economy',
            price: 34,
            image: VolkswagenPolo,
            fuel: '5.0L/100km',
            seats: 5,
            transmission: 'Automatic',
            ac: true,
            rating: 4.7,
            reviews: 378,
            features: ['WiFi', 'Bluetooth'],
            description: 'Compact quality'
        },
        {
            id: 12,
            name: 'Audi A4',
            type: 'luxury',
            price: 109,
            image: AUdiA4Images,
            fuel: '7.8L/100km',
            seats: 5,
            transmission: 'Automatic',
            ac: true,
            rating: 5.0,
            reviews: 145,
            features: ['WiFi', 'Bluetooth', 'Sunroof', 'Cruise Control', 'Premium Sound'], description: 'Engineering excellence'
        }
    ];

    const filteredAndSortedCars = useMemo(() => {
        let filtered = allCars.filter(car => {
            const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                car.type.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesType = selectedFilters.type === 'all' || car.type === selectedFilters.type;
            const matchesPrice = car.price >= selectedFilters.priceRange[0] && car.price <= selectedFilters.priceRange[1];
            const matchesSeats = selectedFilters.seats === 'all' ||
                (selectedFilters.seats === '5' && car.seats === 5) ||
                (selectedFilters.seats === '7' && car.seats === 7);
            const matchesTransmission = selectedFilters.transmission === 'all' || car.transmission === selectedFilters.transmission;

            return matchesSearch && matchesType && matchesPrice && matchesSeats && matchesTransmission;
        });

        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'price-low': return a.price - b.price;
                case 'price-high': return b.price - a.price;
                case 'rating': return b.rating - a.rating;
                case 'popular': return b.reviews - a.reviews;
                default: return 0;
            }
        });

        return filtered;
    }, [searchTerm, selectedFilters, sortBy]);

    const handleFilterChange = (filterType, value) => {
        setSelectedFilters(prev => ({ ...prev, [filterType]: value }));
    };

    const handleCompare = (car) => {
        setCompareList(prev => {
            const exists = prev.find(c => c.id === car.id);
            if (exists) {
                return prev.filter(c => c.id !== car.id);
            }
            return prev.length < 3 ? [...prev, car] : prev;
        });
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-gray-800 pt-24 pb-12 font-sans relative z-0">
            {/* Background glowing effects - optional for light mode, let's keep them subtle */}
            <div className="fixed  top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Page Header */}
                <div className="mb-12 bg-gradient-to-br from-blue-600 to-blue-800 text-center relative overflow-hidden rounded-3xl bg-white border border-gray-200 py-20 px-4 shadow-sm">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 opacity-50 mix-blend-multiply"></div>
                    <div className="relative z-10">
                        <h1 className="text-5xl md:text-6xl text-white font-extrabold text-gray-900 mb-6 tracking-tight">
                            Discover Our <span className="text-yellow-500 bg-clip-text ">Premium Fleet</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200  max-w-3xl mx-auto font-light leading-relaxed">
                            Choose from our extensive collection of vehicles. From elegant economy cars to luxury sedans, we have the perfect ride for your next journey.
                        </p>
                    </div>
                </div>

                {/* Top Bar: Search & View Toggle */}
                <div className="flex flex-col lg:flex-row gap-6 mb-10 items-center justify-between bg-white border border-gray-200 p-4 rounded-2xl shadow-sm">
                    {/* Search Bar */}
                    <div className="relative flex-1 w-full max-w-xl">
                        <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                        <input
                            type="text"
                            placeholder="Search models, brands..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-14 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-gray-800 placeholder-gray-400 shadow-inner"
                        />
                    </div>

                    {/* Sort & View Options */}
                    <div className="flex gap-4 items-center flex-wrap w-full lg:w-auto">
                        {/* Sort Dropdown */}
                        <div className="relative w-full sm:w-auto">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full sm:w-auto appearance-none pl-6 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-gray-700 font-medium cursor-pointer transition-all"
                            >
                                <option value="popular">Most Popular</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Highest Rated</option>
                            </select>
                            <FaFilter className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14}/>
                        </div>

                        {/* View Toggle */}
                        <div className="flex bg-gray-50 border border-gray-200 rounded-xl p-1 overflow-hidden">
                            <button
                                onClick={() => setViewType('grid')}
                                className={`p-3 rounded-lg transition-all duration-300 ${viewType === 'grid' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <FaThLarge size={18}/>
                            </button>
                            <button
                                onClick={() => setViewType('list')}
                                className={`p-3 rounded-lg transition-all duration-300 ${viewType === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <FaList size={18}/>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content: Filters + Cars */}
                <div className="grid lg:grid-cols-4 xl:grid-cols-5 gap-8">
                    {/* Sidebar Filters */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 bg-white border border-gray-200 rounded-3xl p-6 space-y-8 shadow-sm">
                            <div className="flex items-center gap-3 font-bold text-xl border-b border-gray-100 pb-4 text-gray-800">
                                <FaFilter className="text-blue-500"/> Filter Search
                            </div>

                            {/* Car Type */}
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-4 tracking-wide text-sm uppercase">Car Type</h3>
                                <div className="space-y-3">
                                    {['all', 'economy', 'sedan', 'suv', 'luxury'].map(type => (
                                        <label key={type} className="flex items-center gap-3 cursor-pointer group">
                                            <div className="relative flex items-center justify-center">
                                                <input
                                                    type="radio"
                                                    name="type"
                                                    value={type}
                                                    checked={selectedFilters.type === type}
                                                    onChange={(e) => handleFilterChange('type', e.target.value)}
                                                    className="peer sr-only"
                                                />
                                                <div className="w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-blue-500 peer-checked:bg-blue-500 transition-all duration-300"></div>
                                                <div className="absolute inset-0 rounded-full bg-white scale-0 peer-checked:scale-50 transition-transform duration-300"></div>
                                            </div>
                                            <span className="capitalize text-gray-600 group-hover:text-gray-900 transition-colors">{type === 'all' ? 'All Types' : type}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Price Range */}
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-4 tracking-wide text-sm uppercase">Max Price/Day</h3>
                                <div className="space-y-4">
                                    <input
                                        type="range"
                                        min="0"
                                        max="200"
                                        step="10"
                                        value={selectedFilters.priceRange[1]}
                                        onChange={(e) => handleFilterChange('priceRange', [selectedFilters.priceRange[0], parseInt(e.target.value)])}
                                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                                    />
                                    <div className="flex justify-between items-center text-sm font-medium">
                                        <span className="text-gray-500">${selectedFilters.priceRange[0]}</span>
                                        <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-md border border-blue-100">${selectedFilters.priceRange[1]}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Seats */}
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-4 tracking-wide text-sm uppercase">Seats</h3>
                                <div className="flex flex-wrap gap-2">
                                    {['all', '5', '7'].map(seat => (
                                        <button
                                            key={seat}
                                            onClick={() => handleFilterChange('seats', seat)}
                                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                                                selectedFilters.seats === seat 
                                                    ? 'bg-blue-500 text-white shadow-md shadow-blue-500/20' 
                                                    : 'bg-gray-50 border border-gray-200 text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                                            }`}
                                        >
                                            {seat === 'all' ? 'Any' : `${seat} Seats`}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Transmission */}
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-4 tracking-wide text-sm uppercase">Transmission</h3>
                                <div className="flex flex-col gap-3">
                                    {['all', 'Manual', 'Automatic'].map(trans => (
                                        <label key={trans} className="flex items-center gap-3 cursor-pointer group">
                                            <div className="relative flex items-center justify-center">
                                                <input
                                                    type="radio"
                                                    name="transmission"
                                                    value={trans}
                                                    checked={selectedFilters.transmission === trans}
                                                    onChange={(e) => handleFilterChange('transmission', e.target.value)}
                                                    className="peer sr-only"
                                                />
                                                <div className="w-5 h-5 rounded-full border-2 border-gray-300 peer-checked:border-blue-500 peer-checked:bg-blue-500 transition-all duration-300"></div>
                                                <div className="absolute inset-0 rounded-full bg-white scale-0 peer-checked:scale-50 transition-transform duration-300"></div>
                                            </div>
                                            <span className="text-gray-600 group-hover:text-gray-900 transition-colors">{trans === 'all' ? 'Any' : trans}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Reset Filters */}
                            <button
                                onClick={() => {
                                    setSearchTerm('');
                                    setSelectedFilters({
                                        type: 'all',
                                        priceRange: [0, 200],
                                        seats: 'all',
                                        transmission: 'all',
                                        fuelType: 'all',
                                        features: []
                                    });
                                }}
                                className="w-full py-3 bg-gray-50 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-100 hover:border-gray-300 transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                Reset Filters
                            </button>
                        </div>
                    </div>

                    {/* Cars Section */}
                    <div className="lg:col-span-3 xl:col-span-4">
                        {/* Results Info */}
                        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <p className="text-gray-500 font-medium text-lg">
                                Showing <span className="text-blue-600 font-bold">{filteredAndSortedCars.length}</span> luxury vehicles
                            </p>
                            {compareList.length > 0 && (
                                <div className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-xl font-medium text-blue-600 flex items-center gap-2 shadow-sm">
                                    <span className="flex h-6 w-6 items-center justify-center bg-blue-500 text-white rounded-full text-xs font-bold">{compareList.length}</span>
                                    <span>Selected for comparison</span>
                                </div>
                            )}
                        </div>

                        {/* Grid View */}
                        {viewType === 'grid' ? (
                            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                                {filteredAndSortedCars.map(car => (
                                    <div
                                        key={car.id}
                                        className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 group flex flex-col shadow-sm"
                                    >
                                        {/* Car Image */}
                                        <div className="relative h-56 bg-gray-100 flex items-center justify-center overflow-hidden">
                                            <CarImage src={car.image} alt={car.name} />

                                            {/* Top Badges */}
                                            <div className="absolute top-4 left-4 flex gap-2">
                                                <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-3 py-1 rounded-full border border-gray-200 uppercase tracking-wider shadow-sm">
                                                    {car.type}
                                                </span>
                                            </div>

                                            {/* Price Badge */}
                                            <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-1.5 rounded-full font-bold shadow-md shadow-blue-500/20 text-sm">
                                                ${car.price} <span className="text-xs font-medium opacity-80">/day</span>
                                            </div>

                                            {/* Compare Toggle */}
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleCompare(car); }}
                                                className={`absolute bottom-4 right-4 p-3 rounded-full backdrop-blur-md transition-all duration-300 shadow-md ${
                                                    compareList.find(c => c.id === car.id)
                                                        ? 'bg-blue-500 text-white shadow-blue-500/30'
                                                        : 'bg-white/80 text-gray-600 border border-gray-200 hover:bg-white hover:text-blue-500'
                                                }`}
                                            >
                                                <FaCheck size={14}/>
                                            </button>
                                        </div>

                                        {/* Car Info */}
                                        <div className="p-6 flex-1 flex flex-col">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{car.name}</h3>
                                                <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-100">
                                                    <FaStar size={12} className="text-yellow-500" />
                                                    <span className="text-xs text-yellow-700 font-bold">{car.rating}</span>
                                                </div>
                                            </div>
                                            
                                            <p className="text-sm text-gray-500 mb-6 flex-1">{car.description}</p>

                                            {/* Features */}
                                            <div className="grid grid-cols-3 gap-2 mb-6 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                                <div className="flex flex-col items-center gap-2 text-center">
                                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-500 shadow-sm border border-gray-100">
                                                        <FaGasPump size={14} />
                                                    </div>
                                                    <p className="text-xs text-gray-600 font-medium">{car.fuel}</p>
                                                </div>
                                                <div className="flex flex-col items-center gap-2 text-center">
                                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-500 shadow-sm border border-gray-100">
                                                        <FaUsers size={14} />
                                                    </div>
                                                    <p className="text-xs text-gray-600 font-medium">{car.seats} Seats</p>
                                                </div>
                                                <div className="flex flex-col items-center gap-2 text-center">
                                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-500 shadow-sm border border-gray-100">
                                                        <FaTachometerAlt size={14} />
                                                    </div>
                                                    <p className="text-xs text-gray-600 font-medium">{car.transmission}</p>
                                                </div>
                                            </div>

                                            {/* CTA */}
                                            <button 
                                                onClick={() => setSelectedCar(car)}
                                                className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25 transition-all active:scale-[0.98]"
                                            >
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            /* List View */
                            <div className="space-y-6">
                                {filteredAndSortedCars.map(car => (
                                    <div
                                        key={car.id}
                                        className="bg-white border border-gray-100 rounded-3xl p-4 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 flex flex-col md:flex-row gap-6 group shadow-sm"
                                    >
                                        {/* Image */}
                                        <div className="w-full md:w-64 h-48 md:h-auto bg-gray-100 rounded-2xl overflow-hidden relative flex-shrink-0">
                                            <CarImage src={car.image} alt={car.name} />
                                            <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-3 py-1 rounded-full border border-gray-200 uppercase tracking-wider shadow-sm">
                                                {car.type}
                                            </span>
                                        </div>

                                        {/* Details */}
                                        <div className="flex-1 flex flex-col py-2 pr-2">
                                            <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 gap-4">
                                                <div>
                                                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">{car.name}</h3>
                                                    <p className="text-gray-500">{car.description}</p>
                                                </div>
                                                <div className="text-left sm:text-right flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1">
                                                    <div className="text-3xl font-bold text-blue-600">${car.price}<span className="text-sm text-gray-500 font-normal">/day</span></div>
                                                    <div className="flex items-center gap-1.5 bg-yellow-50 px-2.5 py-1 rounded-lg border border-yellow-100">
                                                        <FaStar size={14} className="text-yellow-500" />
                                                        <span className="text-sm text-yellow-700 font-bold">{car.rating} <span className="text-gray-500 font-normal">({car.reviews})</span></span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Features Grid */}
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                                <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                                                    <div className="text-blue-500"><FaGasPump /></div> {car.fuel}
                                                </div>
                                                <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                                                    <div className="text-blue-500"><FaUsers /></div> {car.seats} Seats
                                                </div>
                                                <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                                                    <div className="text-blue-500"><FaTachometerAlt /></div> {car.transmission}
                                                </div>
                                                <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                                                    <div className="text-blue-500"><FaSnowflake /></div> AC Included
                                                </div>
                                            </div>

                                            {/* Features Tags & Actions */}
                                            <div className="mt-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
                                                <div className="flex flex-wrap gap-2">
                                                    {car.features.map(feature => (
                                                        <span key={feature} className="bg-blue-50 text-blue-600 border border-blue-100 text-xs font-medium px-3 py-1.5 rounded-lg">
                                                            {feature}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="flex gap-3 w-full sm:w-auto">
                                                    <button
                                                        onClick={() => handleCompare(car)}
                                                        className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                                                            compareList.find(c => c.id === car.id)
                                                                ? 'bg-blue-50 text-blue-600 border border-blue-200'
                                                                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 shadow-sm'
                                                        }`}
                                                    >
                                                        <FaCheck className={compareList.find(c => c.id === car.id) ? "text-blue-600" : ""} />
                                                        {compareList.find(c => c.id === car.id) ? 'Added' : 'Compare'}
                                                    </button>
                                                    <button
                                                        onClick={() => setSelectedCar(car)}
                                                        className="flex-1 sm:flex-none bg-blue-600 text-white font-bold px-6 py-2.5 rounded-xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20 transition-all"
                                                    >
                                                        Book Now
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* No Results */}
                        {filteredAndSortedCars.length === 0 && (
                            <div className="text-center py-20 bg-white border border-gray-200 rounded-3xl shadow-sm">
                                <div className="text-6xl mb-6 opacity-50">🚗</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">No vehicles found</h3>
                                <p className="text-gray-500 max-w-md mx-auto mb-8">We couldn't find any cars matching your current filters. Try adjusting your search criteria.</p>
                                <button
                                    onClick={() => {
                                        setSearchTerm('');
                                        setSelectedFilters({
                                            type: 'all',
                                            priceRange: [0, 200],
                                            seats: 'all',
                                            transmission: 'all',
                                            fuelType: 'all',
                                            features: []
                                        });
                                    }}
                                    className="px-8 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Comparison Section */}
                {compareList.length > 0 && (
                    <div className="mt-16 bg-white rounded-3xl border border-blue-200 overflow-hidden shadow-xl relative z-10">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400"></div>
                        <div className="p-6 sm:p-8 flex items-center justify-between border-b border-gray-100 bg-gray-50">
                            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                                <FaCheck className="text-blue-500"/> Compare Vehicles
                            </h2>
                            <button
                                onClick={() => setCompareList([])}
                                className="text-gray-400 hover:text-gray-600 transition-colors p-2 bg-white rounded-full shadow-sm border border-gray-200"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="overflow-x-auto custom-scrollbar">
                            <style>{`
                                .custom-scrollbar::-webkit-scrollbar { height: 8px; }
                                .custom-scrollbar::-webkit-scrollbar-track { background: #F3F4F6; border-radius: 4px; }
                                .custom-scrollbar::-webkit-scrollbar-thumb { background: #93C5FD; border-radius: 4px; }
                                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #3B82F6; }
                            `}</style>
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr>
                                        <th className="p-6 min-w-[150px] bg-white text-gray-500 font-medium border-b border-gray-100">Features</th>
                                        {compareList.map(car => (
                                            <th key={car.id} className="p-6 min-w-[250px] bg-white border-b border-gray-100">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-gray-100">
                                                        <CarImage src={car.image} alt={car.name} />
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-gray-900 text-lg">{car.name}</div>
                                                        <div className="text-blue-600 font-semibold">${car.price}/day</div>
                                                    </div>
                                                </div>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { label: 'Type', key: 'type', format: (val) => <span className="capitalize">{val}</span> },
                                        { label: 'Fuel Efficiency', key: 'fuel' },
                                        { label: 'Seats', key: 'seats' },
                                        { label: 'Transmission', key: 'transmission' },
                                        { label: 'Rating', key: 'rating', format: (val) => <span className="flex items-center gap-1 text-yellow-500 font-semibold">{val} <FaStar size={12}/></span> },
                                        { label: 'Top Features', key: 'features', format: (val) => val.join(', ') }
                                    ].map((row, idx) => (
                                        <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                            <td className="p-6 font-medium text-gray-500">{row.label}</td>
                                            {compareList.map(car => (
                                                <td key={car.id} className="p-6 text-gray-800">
                                                    {row.format ? row.format(car[row.key]) : car[row.key]}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                    <tr>
                                        <td className="p-6"></td>
                                        {compareList.map(car => (
                                            <td key={car.id} className="p-6">
                                                <button className="w-full bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-600 font-bold py-3 rounded-xl transition-all duration-300 border border-blue-200 hover:border-transparent">
                                                    Book Now
                                                </button>
                                            </td>
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* Car Details Modal */}
            {selectedCar && (
                <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-300">
                        <button
                            onClick={() => setSelectedCar(null)}
                            className="absolute top-6 right-6 text-gray-500 hover:text-gray-900 bg-white shadow-md border border-gray-200 p-3 rounded-full z-10 transition-colors"
                        >
                            ✕
                        </button>

                        <div className="flex flex-col md:flex-row">
                            {/* Left: Image Container */}
                            <div className="w-full md:w-2/5 h-64 md:h-auto bg-gray-100 relative flex-shrink-0">
                                <CarImage src={selectedCar.image} alt={selectedCar.name} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden"></div>
                                
                                <div className="absolute bottom-6 left-6 md:hidden">
                                    <h2 className="text-3xl font-bold text-white mb-1">{selectedCar.name}</h2>
                                    <p className="text-blue-400 font-bold text-xl">${selectedCar.price}/day</p>
                                </div>
                            </div>

                            {/* Right: Details */}
                            <div className="p-8 md:p-10 w-full md:w-3/5">
                                <div className="hidden md:block mb-8">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h2 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">{selectedCar.name}</h2>
                                            <span className="bg-blue-50 text-blue-600 border border-blue-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                                {selectedCar.type}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-3xl font-bold text-blue-600">${selectedCar.price}</p>
                                            <p className="text-sm text-gray-500">per day</p>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-gray-600 text-lg mb-8 leading-relaxed">{selectedCar.description}</p>
                                
                                <div className="flex items-center gap-3 mb-8 bg-gray-50 inline-flex px-4 py-2 rounded-xl border border-gray-100">
                                    <div className="flex text-yellow-400 gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <FaStar key={i} size={16} fill={i < Math.floor(selectedCar.rating) ? 'currentColor' : 'none'} className={i >= Math.floor(selectedCar.rating) ? "text-gray-300" : ""} />
                                        ))}
                                    </div>
                                    <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                                    <span className="font-medium text-gray-800">{selectedCar.rating} <span className="text-gray-500 font-normal">({selectedCar.reviews} reviews)</span></span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="bg-white border border-gray-100 shadow-sm p-4 rounded-2xl flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                                            <FaGasPump size={16} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium mb-0.5">Fuel</p>
                                            <p className="font-bold text-gray-900 text-sm">{selectedCar.fuel}</p>
                                        </div>
                                    </div>
                                    <div className="bg-white border border-gray-100 shadow-sm p-4 rounded-2xl flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                                            <FaUsers size={16} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium mb-0.5">Seats</p>
                                            <p className="font-bold text-gray-900 text-sm">{selectedCar.seats} Persons</p>
                                        </div>
                                    </div>
                                    <div className="bg-white border border-gray-100 shadow-sm p-4 rounded-2xl flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                                            <FaTachometerAlt size={16} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium mb-0.5">Transmission</p>
                                            <p className="font-bold text-gray-900 text-sm">{selectedCar.transmission}</p>
                                        </div>
                                    </div>
                                    <div className="bg-white border border-gray-100 shadow-sm p-4 rounded-2xl flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                                            <FaSnowflake size={16} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium mb-0.5">Air Conditioning</p>
                                            <p className="font-bold text-gray-900 text-sm">{selectedCar.ac ? 'Included' : 'Not Included'}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="font-bold text-gray-900">Features Included</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedCar.features.map(feature => (
                                            <div key={feature} className="flex items-center gap-2 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700">
                                                <FaCheck className="text-blue-500" size={12} /> {feature}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-10 flex gap-4">
                                    <button className="flex-1 bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25 transition-all text-lg active:scale-[0.98]">
                                        Confirm Booking
                                    </button>
                                    <button className="p-4 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-red-500 transition-colors shadow-sm">
                                        <FaHeart size={24} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cars;
