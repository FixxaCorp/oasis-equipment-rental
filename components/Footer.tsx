import Link from 'next/link'
import { Phone, MapPin, Clock, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-oasis-500 to-sand-500 rounded-lg mr-3"></div>
              <span className="text-xl font-bold">Oasis Equipment Rental</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Your trusted partner for construction equipment, moving supplies, and lumber on the Central Coast. 
              Serving Morro Bay, Los Osos, and surrounding areas with quality equipment and exceptional service.
            </p>
            <div className="flex space-x-4">
              <a href="tel:8057723335" className="flex items-center text-oasis-400 hover:text-oasis-300">
                <Phone className="w-4 h-4 mr-2" />
                Emergency Line: (805) 772-3335
              </a>
            </div>
          </div>

          {/* Morro Bay Location */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Morro Bay Location</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 text-oasis-400" />
                <div>
                  <p>540 Morro Road</p>
                  <p>Morro Bay, CA 93442</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-oasis-400" />
                <p>(805) 772-3335</p>
              </div>
              <div className="flex items-start">
                <Clock className="w-4 h-4 mr-2 mt-0.5 text-oasis-400" />
                <div>
                  <p>Mon-Fri: 7:00 AM - 5:00 PM</p>
                  <p>Sat: 8:00 AM - 5:00 PM</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Los Osos Location */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Los Osos Location</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 text-oasis-400" />
                <div>
                  <p>2101 9th Street</p>
                  <p>Los Osos, CA 93402</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-oasis-400" />
                <p>(805) 528-3335</p>
              </div>
              <div className="flex items-start">
                <Clock className="w-4 h-4 mr-2 mt-0.5 text-oasis-400" />
                <div>
                  <p>Mon-Fri: 7:00 AM - 4:30 PM</p>
                  <p>Sat: 8:00 AM - 4:30 PM</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              <Link href="/equipment" className="text-gray-300 hover:text-white">Equipment</Link>
              <Link href="/lumber" className="text-gray-300 hover:text-white">Lumber</Link>
              <Link href="/locations" className="text-gray-300 hover:text-white">Locations</Link>
              <Link href="/about" className="text-gray-300 hover:text-white">About</Link>
              <Link href="/login" className="text-gray-300 hover:text-white">Client Login</Link>
              <Link href="/admin" className="text-gray-300 hover:text-white">Admin</Link>
            </div>
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Oasis Equipment Rental. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}