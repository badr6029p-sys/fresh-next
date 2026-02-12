'use client'
import Image from 'next/image'
import { useState } from 'react'
import { FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa'

import paymentLogos from '../../../assets/images/paypal.png'
import appStoreBadge from '../../../assets/images/App store.png'
import googlePlayBadge from '../../../assets/images/google play.png'
import amazonLogo from '../../../assets/images/amazon.jpg'
import visaLogo from '../../../assets/images/paypal.png'
import visa from '../../../assets/images/visa.png'
export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`App link sent to ${email}`)
    setEmail('')
  }

  return (
    <footer className="bg-gray-100 py-10 px-6">
      <div className="max-w-screen-xl mx-auto flex flex-col gap-8">

        {/* الجزء الأول - App info + Input */}
        <div className="w-full">
          <h2 className="text-lg font-semibold text-gray-800 mb-2 text-left">
            Get the FreshCart app
          </h2>
          <p className="text-sm text-gray-500 mb-4 text-left">
            We will send you a link, open it on your phone to download the app.
          </p>
          <form 
            onSubmit={handleSubmit} 
            className="w-full flex gap-2"
          >
            <input
              type="email"
              placeholder="Email .."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-grow px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 rounded-md transition"
            >
              Share App Link
            </button>
          </form>
        </div>

        {/* الخط الفاصل */}
        <div className="border-t border-gray-300" />

        {/* الجزء الثاني - باقي الفوتر */}
        <div className="flex flex-col md:flex-row gap-6">

          {/* Left side - App badges + social */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-4 w-full">
              {/* Payment logos */}
              <Image
                src={paymentLogos}
                alt="Payment Partners"
                width={150}
                height={30}
                className="object-contain"
                priority
              />

              {/* App store badges */}
              <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer">
                <Image
                  src={appStoreBadge}
                  alt="App Store"
                  width={100}
                  height={30}
                  className="object-contain"
                  priority
                />
              </a>
              <a href="https://play.google.com" target="_blank" rel="noopener noreferrer">
                <Image
                  src={googlePlayBadge}
                  alt="Google Play"
                  width={100}
                  height={30}
                  className="object-contain"
                  priority
                />
              </a>

              {/* Social icons */}
              <div className="flex items-center gap-3 ml-4">
                <a href="#" className="hover:text-blue-600"><FaFacebookF size={20} /></a>
                <a href="#" className="hover:text-blue-400"><FaTwitter size={20} /></a>
                <a href="#" className="hover:text-green-500"><FaWhatsapp size={20} /></a>
              </div>
            </div>
          </div>

          {/* الخط العمودي للفصل */}
          <div className="hidden md:block w-px bg-gray-300 mx-4" />

          {/* Right side - Payment methods */}
          {/* <div className="flex-1 flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Payment Methods</h2>
            <p className="text-sm text-gray-500">Choose your preferred payment method:</p>
            <div className="flex items-center gap-4 flex-wrap mt-2">
              <Image src={amazonLogo} alt="Amazon Pay" width={100} height={40} className="object-contain" />
              <Image src={visaLogo} alt="Visa" width={100} height={40} className="object-contain" />
              <Image src={visa} alt="Paypal" width={70} height={30} className="object-contain" />
            </div>
          </div> */}

        </div>
      </div>
    </footer>
  )
}











