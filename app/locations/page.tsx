import { MapPin, Phone, Clock, Car, Truck, CheckCircle } from 'lucide-react'

export default function LocationsPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-oasis-50 to-sand-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Two Convenient Locations
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Serving the Central Coast from Morro Bay and Los Osos with quality equipment rental, 
              lumber, and moving services. Professional service at both locations.
            </p>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Morro Bay Location */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-oasis-500 to-oasis-600 p-8 text-white">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">Morro Bay</h2>
                    <p className="text-oasis-100">Main Location & Headquarters</p>
                  </div>
                </div>
                <div className="text-lg">
                  <p className="font-semibold">540 Morro Road</p>
                  <p>Morro Bay, CA 93442</p>
                </div>
              </div>

              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Contact Information</h3>
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-600">
                        <Phone className="w-4 h-4 mr-2 text-oasis-600" />
                        <a href="tel:8057723335" className="hover:text-oasis-600">(805) 772-3335</a>
                      </div>
                      <div className="flex items-start text-gray-600">
                        <Clock className="w-4 h-4 mr-2 mt-0.5 text-oasis-600" />
                        <div>
                          <p>Mon-Fri: 7:00 AM - 5:00 PM</p>
                          <p>Saturday: 8:00 AM - 5:00 PM</p>
                          <p>Sunday: Closed</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Services Available</h3>
                    <ul className="space-y-1 text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-oasis-600" />
                        Construction Equipment
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-oasis-600" />
                        Moving Trucks & Trailers
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-oasis-600" />
                        Lumber & Building Materials
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-oasis-600" />
                        Power Tools & Equipment
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-oasis-600" />
                        Local Delivery Service
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-oasis-50 p-4 rounded-lg mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Parking & Access</h4>
                  <p className="text-gray-600 text-sm">
                    Easy access parking with loading dock. Commercial vehicles welcome. 
                    Drive around back for equipment pickup and lumber loading.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a 
                    href="tel:8057723335"
                    className="flex-1 bg-oasis-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-oasis-700 transition-colors text-center"
                  >
                    Call Morro Bay
                  </a>
                  <a 
                    href="https://maps.google.com/?q=540+Morro+Road,+Morro+Bay,+CA+93442"
                    target="_blank"
                    className="flex-1 border-2 border-oasis-600 text-oasis-600 px-6 py-3 rounded-lg font-semibold hover:bg-oasis-50 transition-colors text-center"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Los Osos Location */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-sand-500 to-sand-600 p-8 text-white">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">Los Osos</h2>
                    <p className="text-sand-100">U-Haul Partner Location</p>
                  </div>
                </div>
                <div className="text-lg">
                  <p className="font-semibold">2101 9th Street</p>
                  <p>Los Osos, CA 93402</p>
                </div>
              </div>

              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Contact Information</h3>
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-600">
                        <Phone className="w-4 h-4 mr-2 text-sand-600" />
                        <a href="tel:8055283335" className="hover:text-sand-600">(805) 528-3335</a>
                      </div>
                      <div className="flex items-start text-gray-600">
                        <Clock className="w-4 h-4 mr-2 mt-0.5 text-sand-600" />
                        <div>
                          <p>Mon-Fri: 7:00 AM - 4:30 PM</p>
                          <p>Saturday: 8:00 AM - 4:30 PM</p>
                          <p>Sunday: Closed</p>
                          <p className="text-sm text-sand-600 mt-1">24-hour return available</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Services Available</h3>
                    <ul className="space-y-1 text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-sand-600" />
                        U-Haul Moving Trucks
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-sand-600" />
                        Trailers & Towing Equipment
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-sand-600" />
                        Moving & Packing Supplies
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-sand-600" />
                        Construction Equipment
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-sand-600" />
                        Propane Services
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-sand-50 p-4 rounded-lg mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">U-Haul Partnership</h4>
                  <p className="text-gray-600 text-sm">
                    Authorized U-Haul dealer with full rental fleet. Reserve online or by phone. 
                    Convenient 24-hour return service available.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a 
                    href="tel:8055283335"
                    className="flex-1 bg-sand-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-sand-700 transition-colors text-center"
                  >
                    Call Los Osos
                  </a>
                  <a 
                    href="https://maps.google.com/?q=2101+9th+Street,+Los+Osos,+CA+93402"
                    target="_blank"
                    className="flex-1 border-2 border-sand-600 text-sand-600 px-6 py-3 rounded-lg font-semibold hover:bg-sand-50 transition-colors text-center"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Map */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Service Area
            </h2>
            <p className="text-xl text-gray-600">
              We serve the greater Central Coast area with delivery and pickup services
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-16 h-16 bg-oasis-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Car className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Primary Service Area</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Morro Bay</li>
                <li>• Los Osos</li>
                <li>• Baywood Park</li>
                <li>• Cayucos</li>
                <li>• Harmony</li>
                <li>• Cambria</li>
              </ul>
              <p className="text-sm text-gray-500 mt-3">Free delivery within 5 miles</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-16 h-16 bg-sand-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Extended Service Area</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• San Luis Obispo</li>
                <li>• Atascadero</li>
                <li>• Paso Robles</li>
                <li>• Pismo Beach</li>
                <li>• Arroyo Grande</li>
                <li>• Templeton</li>
              </ul>
              <p className="text-sm text-gray-500 mt-3">Delivery available (charges apply)</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-16 h-16 bg-oasis-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Special Arrangements</h3>
              <p className="text-gray-600 mb-3">
                Need service outside our normal area? We can often arrange special delivery for larger orders.
              </p>
              <a 
                href="tel:8057723335"
                className="block w-full bg-oasis-600 text-white py-2 rounded-lg font-semibold hover:bg-oasis-700 transition-colors text-center"
              >
                Call to Discuss
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-oasis-600 to-sand-600 rounded-2xl p-8 lg:p-12 text-white">
            <div className="text-center mb-8">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Delivery & Pickup Services</h2>
              <p className="text-xl opacity-90">
                We make it easy to get what you need, when you need it
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Truck className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold mb-2">Equipment Delivery</h3>
                <p className="opacity-90">
                  Heavy equipment delivered to your job site with setup assistance available
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Car className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold mb-2">Lumber Delivery</h3>
                <p className="opacity-90">
                  Materials delivered and stacked at your location for orders over $500
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Clock className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold mb-2">Flexible Pickup</h3>
                <p className="opacity-90">
                  24-hour return available at Los Osos location for your convenience
                </p>
              </div>
            </div>

            <div className="text-center mt-8">
              <a 
                href="tel:8057723335"
                className="bg-white text-oasis-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Schedule Delivery
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}