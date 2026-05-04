import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Lock, Car, Eye, EyeOff } from 'lucide-react'
import { FaFacebook, FaGoogle } from 'react-icons/fa'

const Login = () => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4 py-10'>

      {/* Card */}
      <div className='w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden'>

        {/* Top Banner */}
        <div className='bg-gradient-to-r from-blue-600 to-indigo-700 px-8 pt-10 pb-8 text-white text-center'>
          <div className='flex justify-center items-center gap-2 mb-3'>
            <Car className='w-9 h-9' />
            <span className='text-3xl font-extrabold tracking-wide'>AutoRent</span>
          </div>
          <h2 className='text-2xl font-bold mb-1'>Welcome Back 👋</h2>
          <p className='text-blue-100 text-sm'>Sign in to your account to continue</p>
        </div>

        {/* Form Body */}
        <div className='px-8 py-8'>
          <form>

            {/* Email */}
            <div className='mb-4'>
              <label className='block text-sm font-semibold text-gray-700 mb-1'>Email Address</label>
              <div className='relative'>
                <Mail className='absolute left-3 top-3 text-blue-400 w-5 h-5' />
                <input
                  type='email'
                  placeholder='Enter your email'
                  className='w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition'
                />
              </div>
            </div>

            {/* Password */}
            <div className='mb-2'>
              <label className='block text-sm font-semibold text-gray-700 mb-1'>Password</label>
              <div className='relative'>
                <Lock className='absolute left-3 top-3 text-blue-400 w-5 h-5' />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Enter your password'
                  className='w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition'
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-3 text-gray-400 hover:text-blue-500 transition'
                >
                  {showPassword ? <EyeOff className='w-5 h-5' /> : <Eye className='w-5 h-5' />}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className='flex justify-between items-center text-sm mb-6 mt-3'>
              <label className='flex items-center gap-2 cursor-pointer text-gray-600'>
                <input type='checkbox' className='cursor-pointer accent-blue-600' />
                <span>Remember me</span>
              </label>
              <Link
                to='/forgotpassword'
                className='text-blue-600 font-semibold hover:underline hover:text-blue-800 transition'
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type='submit'
              className='w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white py-2.5 rounded-xl font-bold text-base tracking-wide shadow-md hover:shadow-lg transition-all duration-200'
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className='flex items-center gap-3 my-6'>
            <div className='flex-1 h-px bg-gray-200'></div>
            <span className='text-sm text-gray-400 font-medium'>Or continue with</span>
            <div className='flex-1 h-px bg-gray-200'></div>
          </div>

          {/* Social Buttons */}
          <div className='flex gap-3'>
            <button className='w-1/2 flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-200'>
              <FaGoogle /> Google
            </button>
            <button className='w-1/2 flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200'>
              <FaFacebook /> Facebook
            </button>
          </div>

          {/* Register Link */}
          <p className='text-center text-sm text-gray-500 mt-6'>
            Don't have an account?{' '}
            <Link to='/register' className='text-blue-600 font-bold hover:underline hover:text-blue-800 transition'>
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login