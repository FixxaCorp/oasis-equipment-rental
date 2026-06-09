'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone, MapPin } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-oasis-500 to-sand-500 rounded-lg mr-3"></div>
              <span className="text-xl font-bold text-gray-900">Oasis Equipment Rental</span>
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/equipment" className="text-gray-700 hover:text-oasis-600 px-3 py-2 rounded-md font-medium">
              Equipment
            </Link>
            <Link href="/lumber" className="text-gray-700 hover:text-oasis-600 px-3 py-2 rounded-md font-medium">
              Lumber
            </Link>
            <Link href="/locations" className="text-gray-700 hover:text-oasis-600 px-3 py-2 rounded-md font-medium">
              Locations
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-oasis-600 px-3 py-2 rounded-md font-medium">
              About
            </Link>
            <Link href="/team" className="text-gray-700 hover:text-oasis-600 px-3 py-2 rounded-md font-medium">
              Team
            </Link>
            <div className="flex items-center space-x-4 ml-6">
              <a href="tel:8057723335" className="flex items-center text-oasis-600 hover:text-oasis-700">
                <Phone className="w-4 h-4 mr-1" />
                <span className="text-sm font-medium">(805) 772-3335</span>
              </a>
              <Link 
                href="/login" 
                className="bg-oasis-600 text-white px-4 py-2 rounded-md font-medium hover:bg-oasis-700 transition-colors"
              >
                Client Login
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link 
                href="/equipment" 
                className="block px-3 py-2 text-gray-700 hover:text-oasis-600"
                onClick={() => setIsOpen(false)}
              >
                Equipment
              </Link>
              <Link 
                href="/lumber" 
                className="block px-3 py-2 text-gray-700 hover:text-oasis-600"
                onClick={() => setIsOpen(false)}
              >
                Lumber
              </Link>
              <Link 
                href="/locations" 
                className="block px-3 py-2 text-gray-700 hover:text-oasis-600"
                onClick={() => setIsOpen(false)}
              >
                Locations
              </Link>
              <Link 
                href="/about" 
                className="block px-3 py-2 text-gray-700 hover:text-oasis-600"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/team" 
                className="block px-3 py-2 text-gray-700 hover:text-oasis-600"
                onClick={() => setIsOpen(false)}
              >
                Team
              </Link>
              <div className="border-t pt-3 mt-3">
                <a href="tel:8057723335" className="flex items-center px-3 py-2 text-oasis-600">
                  <Phone className="w-4 h-4 mr-2" />
                  (805) 772-3335
                </a>
                <Link 
                  href="/login" 
                  className="block mx-3 mt-2 bg-oasis-600 text-white px-4 py-2 rounded-md font-medium text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Client Login
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}