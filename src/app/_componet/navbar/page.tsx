'use client'
import React, { useState } from 'react'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import logo from '../../../assets/images/freshcart-logo.svg'
import Image from 'next/image'
import { FaFacebookF, FaTwitter, FaTiktok, FaWhatsapp } from 'react-icons/fa'
import { DropdownMenuBasic } from '../dropdown-menu/dropdown';
import { cartresponse } from '@/types/cart-response'
import { useQuery } from '@tanstack/react-query'
import { FaUserCircle } from "react-icons/fa";
export default function Navbar() {
  const { data: cartdata, isError, isLoading } = useQuery<cartresponse>({
    queryKey: ['get-cart'],
    queryFn: async () => {
      const resp = await fetch('/api/cart')
      const payload = await resp.json()
      return payload


    }

  })


  const { status, data: session } = useSession()
  const pathhead = usePathname()
  const [isopen, setIsOpen] = useState(false)

  const path = [
    { herf: '/', contect: 'Home' },
    { herf: '/allorders', contect: 'allorders' },
    { herf: '/brands', contect: 'Brands' },
    { herf: '/wishlist', contect: 'wishlist' },
    { herf: '/categories', contect: 'categories' }
  ]

  const authpath = [
    { herf: '/login', contect: 'Login' },
    { herf: '/register', contect: 'Register' },
  ]

  function changeIsOpen() {
    setIsOpen(!isopen)
  }

  function logout() {
    signOut({ callbackUrl: '/login' })
  }


  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-screen-xl mx-auto px-4 py-10 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image src={logo} alt="logo" width={120} height={40} priority />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-6">
          {path.map((elm) => (
            <li key={elm.contect}>
              <Link
                href={elm.herf}
                className={`transition ${pathhead === elm.herf
                  ? "text-emerald-700 font-semibold"
                  : "text-gray-700 hover:text-emerald-600"
                  }`}
              >
                {elm.contect}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="hidden md:flex items-center space-x-5">

          {/* Social */}
          <div className="flex space-x-3 text-gray-700">
            <FaTiktok className="hover:text-emerald-600 cursor-pointer" />
            <FaFacebookF className="hover:text-emerald-600 cursor-pointer" />
            <FaTwitter className="hover:text-emerald-600 cursor-pointer" />
            <FaWhatsapp className="hover:text-emerald-600 cursor-pointer" />
          </div>

          {/* Auth */}
          {status === "authenticated" ? (
            <div className="flex items-center space-x-4">

              {/* Profile */}
              <Link
                href="/profile"
                className="p-1 rounded-full hover:bg-emerald-50 transition"
              >
                {(session?.user as any)?.image ? (
                  <Image
                    src={(session.user as any).image}
                    alt="profile"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                ) : (
                  <FaUserCircle className="w-6 h-6 text-gray-700 hover:text-emerald-600" />
                )}
              </Link>

              {/* Cart */}
              <Link href="/cart" className="relative">
                {(cartdata?.numOfCartItems ?? 0) > 0 && (
                  <span className="absolute -top-2 -right-2 bg-emerald-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {cartdata?.numOfCartItems ?? 0}
                  </span>
                )}

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-6 h-6 text-gray-700 hover:text-emerald-600"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                  />
                </svg>
              </Link>

              <span className="text-gray-700">
                Hi, {session?.user.name}
              </span>

              <button
                onClick={logout}
                className="text-gray-700 hover:text-emerald-600"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex space-x-4">
              {authpath.map((elm) => (
                <Link
                  key={elm.contect}
                  href={elm.herf}
                  className="text-gray-700 hover:text-emerald-600"
                >
                  {elm.contect}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Mobile Button */}
        <button
          onClick={changeIsOpen}
          className="md:hidden text-gray-700"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isopen && (
        <div className="md:hidden bg-white border-t">
          <ul className="flex flex-col p-4 space-y-3">

            {path.map((elm) => (
              <Link
                key={elm.contect}
                href={elm.herf}
                className="text-gray-700 hover:text-emerald-600"
                onClick={() => setIsOpen(false)}
              >
                {elm.contect}
              </Link>
            ))}

            <hr />

            {status === "authenticated" ? (
              <>
                <span className="text-gray-700">
                  Hi, {session?.user.name}
                </span>

                <Link
                  href="/profile"
                  className="flex items-center gap-2 text-gray-700 hover:text-emerald-600"
                >
                  <FaUserCircle />
                  Profile
                </Link>

                <Link
                  href="/cart"
                  className="text-gray-700 hover:text-emerald-600"
                >
                  Cart ({cartdata?.numOfCartItems || 0})
                </Link>

                <button
                  onClick={logout}
                  className="text-left text-gray-700 hover:text-emerald-600"
                >
                  Logout
                </button>
              </>
            ) : (
              authpath.map((elm) => (
                <Link
                  key={elm.contect}
                  href={elm.herf}
                  className="text-gray-700 hover:text-emerald-600"
                >
                  {elm.contect}
                </Link>
              ))
            )}
          </ul>
        </div>
      )}
    </nav>
  );


}
