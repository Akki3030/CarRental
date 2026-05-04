import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, Car, CheckCircle } from 'lucide-react'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) {
      alert('Please enter your email')
      return
    }
    console.log('Reset link sent to:', email)
    setSent(true)
  }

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
          <h2 className='text-2xl font-bold mb-1'>Forgot Password 🔐</h2>
          <p className='text-blue-100 text-sm'>We'll send a reset link to your email</p>
        </div>

        {/* Form Body */}
        <div className='px-8 py-8'>

          {/* Back to Login */}
          <Link
            to='/login'
            className='inline-flex items-center text-sm text-blue-600 font-semibold hover:underline hover:text-blue-800 transition mb-6'
          >
            <ArrowLeft className='w-4 h-4 mr-1' /> Back to Login
          </Link>

          {!sent ? (
            <form onSubmit={handleSubmit}>

              {/* Email */}
              <div className='mb-6'>
                <label className='block text-sm font-semibold text-gray-700 mb-1'>Email Address</label>
                <div className='relative'>
                  <Mail className='absolute left-3 top-3 text-blue-400 w-5 h-5' />
                  <input
                    type='email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='Enter your registered email'
                    className='w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition'
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type='submit'
                className='w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white py-2.5 rounded-xl font-bold text-base tracking-wide shadow-md hover:shadow-lg transition-all duration-200'
              >
                Send Reset Link
              </button>
            </form>
          ) : (
            /* Success State */
            <div className='text-center py-6'>
              <CheckCircle className='w-16 h-16 text-green-500 mx-auto mb-4' />
              <h3 className='text-xl font-bold text-gray-800 mb-2'>Check Your Email!</h3>
              <p className='text-gray-500 text-sm mb-2'>
                A password reset link has been sent to:
              </p>
              <p className='text-blue-600 font-semibold mb-4'>{email}</p>
              <p className='text-gray-400 text-xs mb-6'>
                Didn't receive it? Check your spam folder or try again.
              </p>
              <button
                onClick={() => { setSent(false); setEmail('') }}
                className='text-sm text-blue-600 font-semibold hover:underline transition'
              >
                Try a different email
              </button>
            </div>
          )}

          {/* Footer Links */}
          <div className='mt-8 pt-6 border-t border-gray-100 flex justify-center gap-4 text-sm'>
            <Link to='/login' className='text-gray-500 hover:text-blue-600 transition font-medium'>
              Sign In
            </Link>
            <span className='text-gray-300'>|</span>
            <Link to='/register' className='text-gray-500 hover:text-blue-600 transition font-medium'>
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword