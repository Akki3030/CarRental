import { Shield, Clock4, CreditCard, MapPin, Headphones, FileBadge, Users, Zap } from 'lucide-react'
import React from 'react'

const Features = () => {

const feature = [
  {
    title:'Fully Insured',
  description:'All our vehicles come with comprehensive insurance coverage for your peace of mind.',
  icons:<Shield className='w-8 h-8'/>
  },

    {
    title:'24/7 Service',
  description:'Round-the-clock customer support and roadside assistance whenever you need it.',
  icons:<Clock4 className='w-8 h-8'/>
  },
    {
    title:'Easy Payment',
  description:'Secure online payments with multiple payment options and instant confimation.',
  icons:<CreditCard className='w-8 h-8'/>
  },
  {
    title:'Multiple Locations',
  description:'Pick up and drop off at any of our 50+ convenient locations across the country.',
  icons:<MapPin className='w-8 h-8'/>
  },
    {
    title:'Expert Support',
  description:'Our dedicated team is here to help you fine the perfect vehicle for your needs.',
  icons:<Headphones className='w-8 h-8'/>
  },
    {
    title:'Premium Quality',
  description:'All vehicles are regularly maintained and meet our hidh-quality standards and materials.',
  icons:<FileBadge className='w-8 h-8'/>
  },
  {
    title:'Trusted by Thousands',
  description:'Join over 100,000 satisfied customers who trust us with theri transportation needs.',
  icons:<Users className='w-8 h-8'/>
  },
    {
    title:'Instant Booking',
  description:'Book your in just few clicks and get instant confirmation via email or mobile numbers.',
  icons:<Zap className='w-8 h-8'/>
  },
]




  return (
    <section className='bg-gray-100 py-16 lg:px-28 sm:px-16 px-4 mt-24'>
      <div className='max-w-7xl mx-auto text-center mb-12'>
        <h2 className='sm:text-4xl text-3xl font-bold text-gray-800 mb-4 hero-reveal'>Why Choose AutoRent?</h2>
        <p className='text-gray-600 mb-12 max-w-2xl mx-auto text-lg hero-reveal'>we're committed to providing you with the best car rental experience through our premium services and customer-first approch</p>


  <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center gap-4 '>
    {feature.map((feature, index) => (
  <div
  key={index}
  className='flex flex-col bg-white items-center text-center border border-gray-300 p-8 rounded-lg shadow-sm hover:shadow-md transform hover:-translate-y-2 transition duration-300 reveal-y'>
<div className='w-16 h-16 flex items-center justify-center rounded-full bg-blue-500 mb-4 text-white'>{feature.icons}</div>
<h3 className='text-lg font-semibold text-gray-800 mb-2'>{feature.title}</h3>
<p className='text-sm text-gray-600'>{feature.description}</p>
  </div>
 ) )}
      </div>
      </div>
    </section>
  )
}

export default Features
