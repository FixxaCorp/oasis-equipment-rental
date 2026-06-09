import Link from 'next/link'
import { ArrowRight, CheckCircle, MapPin, Phone, Clock, Truck, Wrench, TreePine } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-16 bg-gradient-to-br from-oasis-50 to-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Your Central Coast
                <span className="text-oasis-600 block">Equipment Partner</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Professional equipment rental services in Morro Bay and Los Osos. 
                From construction tools to moving trucks, we&apos;ve got you covered.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/equipment" 
                  className="bg-oasis-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-oasis-700 transition-colors inline-flex items-center justify-center"
                >
                  Browse Equipment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <a 
                  href="tel:8057723335" 
                  className="border-2 border-oasis-600 text-oasis-600 px-8 py-4 rounded-lg font-semibold hover:bg-oasis-50 transition-colors inline-flex items-center justify-center"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Call Now
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-oasis-500 to-sand-500 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Quick Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-3" />
                    <div>
                      <p className="font-semibold">Morro Bay</p>
                      <p className="text-sm opacity-90">540 Morro Road</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-3" />
                    <div>
                      <p className="font-semibold">Los Osos</p>
                      <p className="text-sm opacity-90">2101 9th Street</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 mr-3" />
                    <div>
                      <p className="font-semibold">Mon-Fri: 7 AM - 5 PM</p>
                      <p className="text-sm opacity-90">Saturday: 8 AM - 5 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Complete Equipment Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From heavy construction equipment to moving supplies and quality lumber, 
              we provide everything you need for your project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-oasis-50 to-white p-8 rounded-2xl border border-oasis-100">
              <div className="w-16 h-16 bg-oasis-600 rounded-xl flex items-center justify-center mb-6">
                <Wrench className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Construction Equipment</h3>
              <p className="text-gray-600 mb-6">
                Professional-grade tools and machinery for all your construction and contractor needs.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-oasis-600 mr-2" />
                  Power tools & equipment
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-oasis-600 mr-2" />
                  Heavy machinery
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-oasis-600 mr-2" />
                  Safety equipment
                </li>
              </ul>
              <Link 
                href="/equipment" 
                className="text-oasis-600 font-semibold hover:text-oasis-700 inline-flex items-center"
              >
                View Equipment
                <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </div>

            <div className="bg-gradient-to-br from-sand-50 to-white p-8 rounded-2xl border border-sand-100">
              <div className="w-16 h-16 bg-sand-600 rounded-xl flex items-center justify-center mb-6">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Moving & Transport</h3>
              <p className="text-gray-600 mb-6">
                Trucks, trailers, and moving supplies to make your relocation smooth and easy.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-sand-600 mr-2" />
                  Moving trucks
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-sand-600 mr-2" />
                  Trailers & towing
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-sand-600 mr-2" />
                  Packing supplies
                </li>
              </ul>
              <Link 
                href="/equipment" 
                className="text-sand-600 font-semibold hover:text-sand-700 inline-flex items-center"
              >
                View Moving Options
                <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </div>

            <div className="bg-gradient-to-br from-oasis-50 to-white p-8 rounded-2xl border border-oasis-100">
              <div className="w-16 h-16 bg-oasis-600 rounded-xl flex items-center justify-center mb-6">
                <TreePine className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lumber & Materials</h3>
              <p className="text-gray-600 mb-6">
                High-quality lumber and building materials for all your construction projects.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-oasis-600 mr-2" />
                  Dimensional lumber
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-oasis-600 mr-2" />
                  Plywood & panels
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-oasis-600 mr-2" />
                  Hardware & fasteners
                </li>
              </ul>
              <Link 
                href="/lumber" 
                className="text-oasis-600 font-semibold hover:text-oasis-700 inline-flex items-center"
              >
                View Lumber
                <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Two Convenient Locations
            </h2>
            <p className="text-xl text-gray-600">
              Serving the Central Coast with equipment rental expertise
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Morro Bay Location */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-oasis-600 rounded-lg flex items-center justify-center mr-4">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Morro Bay</h3>
                  <p className="text-gray-600">Main Location</p>
                </div>
              </div>
              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-semibold text-gray-900">540 Morro Road</p>
                  <p className="text-gray-600">Morro Bay, CA 93442</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">(805) 772-3335</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Hours:</p>
                  <p className="text-gray-600">Mon-Fri: 7:00 AM - 5:00 PM</p>
                  <p className="text-gray-600">Saturday: 8:00 AM - 5:00 PM</p>
                  <p className="text-gray-600">Sunday: Closed</p>
                </div>
              </div>
              <a 
                href="tel:8057723335"
                className="w-full bg-oasis-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-oasis-700 transition-colors inline-flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call Morro Bay
              </a>
            </div>

            {/* Los Osos Location */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-sand-600 rounded-lg flex items-center justify-center mr-4">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Los Osos</h3>
                  <p className="text-gray-600">U-Haul Partner Location</p>
                </div>
              </div>
              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-semibold text-gray-900">2101 9th Street</p>
                  <p className="text-gray-600">Los Osos, CA 93402</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">(805) 528-3335</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Hours:</p>
                  <p className="text-gray-600">Mon-Fri: 7:00 AM - 4:30 PM</p>
                  <p className="text-gray-600">Saturday: 8:00 AM - 4:30 PM</p>
                  <p className="text-gray-600">Sunday: Closed</p>
                  <p className="text-sm text-gray-500 mt-2">24-hour customer return available</p>
                </div>
              </div>
              <a 
                href="tel:8055283335"
                className="w-full bg-sand-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-sand-700 transition-colors inline-flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call Los Osos
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-oasis-600 to-sand-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us today for equipment rental, lumber, or moving services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:8057723335" 
              className="bg-white text-oasis-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center justify-center"
            >
              <Phone className="mr-2 w-5 h-5" />
              Call (805) 772-3335
            </a>
            <Link 
              href="/equipment" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-oasis-600 transition-colors inline-flex items-center justify-center"
            >
              Browse Equipment
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}