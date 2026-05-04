import React, { useEffect, useState} from 'react'
import ScrollReveal from 'scrollreveal';
import { MapPin, Calendar, Clock, Search, X } from 'lucide-react'

const Hero = () => {

  

   const [form, setForm] = useState({
    city: "",
    pickupDate: "",
    pickupTime: "",
    returnDate: ""
  });

  useEffect(() => {
    ScrollReveal().reveal('.hero-reveal', {
      distance: '50px',
      scale: 0.9,
      duration: 1200,
      easing: 'ease-in-out',
      origin: 'left',
      reset: false,
    });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setForm({
      city: "",
      pickupDate: "",
      pickupTime: "",
      returnDate: ""
    });
  };



  const handleSearch = () => {
  if (!form.city || !form.pickupDate || !form.pickupTime) {
    alert("Please fill all required fields");
    return;
  }

  // 👉 Replace this with API / navigation
  console.log("Search Data:", form);
};

  return (
    <section className='bg-gradient-to-br from-blue-500 h-screen to-blue-700 text-white sm:py-28 py-16 text-center w-full '>
      <h1 className='text-4xl sm:text-5xl font-bold mb-4 hero-reveal top-3'>Find Your perfect <span className='text-yellow-500'>Rental Car</span></h1>
      <p className='text-lg sm:text-md font-normal'>Discover amazing deals on quality vehicles. Book now and drive away with confidence.</p>

      {/* {from } */}

      <div className='bg-white rounded-xl mt-12 shadow-lg p-4 sm:p-6 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-5 gap-4 items-end text-black'>

        {/* Pickup Location */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <MapPin className='w-5 h-5' /> Pickup Location
          </label>
          <select
            name="city"
value={form.city}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select city</option>
            <option>New York</option>
            <option>Phoenix</option>
            <option>Austin</option>
          </select>
        </div>

        {/* Pickup Date */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Calendar className='w-5 h-5' /> Pickup Date
          </label>
          <input
            type="date"
            name="pickupDate"
value={form.pickupDate}
            onChange={handleChange}
            className='w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Pickup Time */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Clock className='w-5 h-5' /> Pickup Time
          </label>
          <input
            type="time"
            name="pickupTime"
value={form.pickupTime}
            onChange={handleChange}
            className='w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Return Date */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Calendar className='w-5 h-5' /> Return Date
          </label>
          <input
            type="date"
            name="returnDate"
value={form.returnDate}
            onChange={handleChange}
            className='w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>

        {/* Buttons */}
        <div className='flex gap-2'>

          {/* Search */}
          <button
          onClick={handleSearch}
          
            className='flex items-center justify-center gap-2 flex-1 border border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white  py-2 rounded transition'
          >
            <Search className='w-5 h-5' />
            Search Car
          </button>

          {/* Clear */}
          <button
            onClick={handleClear}
            type="button"
            className='flex items-center justify-center border border-red-500 text-red-500 hover:bg-red-500 cursor-pointer hover:text-white px-3 rounded transition duration-300'
          >
            <X className='w-5 h-5' />
          </button>

        </div>

      </div>

      {/* Stats */}
      <div className="mt-16 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-white hero-reveal">
        <div>
          <h2 className="sm:text-4xl text-3xl font-bold">500+</h2>
          <p className="sm:text-lg text-gray-200">Premium Cars</p>
        </div>
        <div>
          <h2 className="sm:text-4xl text-3xl font-bold">50+</h2>
          <p className="sm:text-lg text-gray-200">Locations</p>
        </div>
        <div>
          <h2 className="sm:text-4xl text-3xl font-bold">24/7</h2>
          <p className="sm:text-lg text-gray-200">Support</p>
        </div>
        <div>
          <h2 className="sm:text-4xl text-3xl font-bold">99%</h2>
          <p className="sm:text-lg text-gray-200">Satisfaction</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
