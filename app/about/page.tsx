import { CheckCircle, Award, Users, Clock, Phone, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-oasis-50 to-sand-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Your Trusted Equipment
                <span className="text-oasis-600 block">Partner Since Day One</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                For over two decades, Oasis Equipment Rental has been the Central Coast's 
                go-to source for quality equipment, competitive rates, and exceptional service. 
                We're more than a rental company—we're your project partners.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/team" 
                  className="bg-oasis-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-oasis-700 transition-colors inline-flex items-center justify-center"
                >
                  Meet Our Team
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <a 
                  href="tel:8057723335" 
                  className="border-2 border-oasis-600 text-oasis-600 px-6 py-3 rounded-lg font-semibold hover:bg-oasis-50 transition-colors inline-flex items-center justify-center"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Contact Us
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-oasis-500 to-sand-500 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Our Promise</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 mr-3" />
                    <span>Quality equipment, always maintained</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 mr-3" />
                    <span>Fair prices, no hidden fees</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 mr-3" />
                    <span>Expert advice and support</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 mr-3" />
                    <span>Local service, community focused</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Our Story
              </h2>
              <p className="text-xl text-gray-600">
                From humble beginnings to Central Coast leader
              </p>
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-6">
                  <p className="text-gray-600 leading-relaxed">
                    Oasis Equipment Rental began with a simple idea: provide the Central Coast 
                    with reliable, well-maintained equipment at fair prices. What started as a 
                    small operation in Morro Bay has grown into the area's most trusted equipment 
                    rental company.
                  </p>
                  
                  <p className="text-gray-600 leading-relaxed">
                    Our founders recognized that contractors, homeowners, and businesses needed 
                    a reliable partner—someone who understood their projects and could provide 
                    not just equipment, but expertise and support.
                  </p>

                  <p className="text-gray-600 leading-relaxed">
                    Today, we operate from two strategic locations, maintain one of the largest 
                    and most diverse equipment fleets on the Central Coast, and continue to 
                    invest in the latest tools and technology.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-sand-50 to-oasis-50 p-8 rounded-2xl">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Company Milestones</h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-4 h-4 bg-oasis-600 rounded-full mr-3 mt-1"></div>
                      <div>
                        <p className="font-semibold text-gray-900">2001 - Founded</p>
                        <p className="text-gray-600 text-sm">Started operations in Morro Bay</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-4 h-4 bg-sand-600 rounded-full mr-3 mt-1"></div>
                      <div>
                        <p className="font-semibold text-gray-900">2008 - Expansion</p>
                        <p className="text-gray-600 text-sm">Opened Los Osos location</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-4 h-4 bg-oasis-600 rounded-full mr-3 mt-1"></div>
                      <div>
                        <p className="font-semibold text-gray-900">2015 - U-Haul Partnership</p>
                        <p className="text-gray-600 text-sm">Became authorized dealer</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-4 h-4 bg-sand-600 rounded-full mr-3 mt-1"></div>
                      <div>
                        <p className="font-semibold text-gray-900">2020 - Lumber Division</p>
                        <p className="text-gray-600 text-sm">Added building materials</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-4 h-4 bg-oasis-600 rounded-full mr-3 mt-1"></div>
                      <div>
                        <p className="font-semibold text-gray-900">2024 - Digital Upgrade</p>
                        <p className="text-gray-600 text-sm">Modern online services</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-oasis-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Quality First</h3>
              <p className="text-gray-600">
                Every piece of equipment is maintained to the highest standards. We inspect, 
                service, and test our tools regularly so you can work with confidence.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-sand-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Customer Partnership</h3>
              <p className="text-gray-600">
                We don't just rent equipment—we partner with you on your projects. 
                Our team provides expertise, advice, and support every step of the way.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-oasis-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Community Commitment</h3>
              <p className="text-gray-600">
                As a local business, we're invested in the Central Coast community. 
                We support local contractors, homeowners, and businesses with reliable service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Complete Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for construction, moving, and home improvement projects
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Equipment Categories</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-oasis-600 mr-3" />
                  Construction Equipment
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-oasis-600 mr-3" />
                  Power Tools
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-oasis-600 mr-3" />
                  Moving Trucks & Trailers
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-oasis-600 mr-3" />
                  Landscaping Equipment
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-oasis-600 mr-3" />
                  Flooring & Restoration
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-oasis-600 mr-3" />
                  Safety & Access Equipment
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-oasis-600 mr-3" />
                  Lumber & Building Materials
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-oasis-600 mr-3" />
                  Hardware & Fasteners
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Additional Services</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sand-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Equipment Training</h4>
                    <p className="text-gray-600 text-sm">Safety orientation and operating instructions</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sand-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Delivery & Pickup</h4>
                    <p className="text-gray-600 text-sm">Local delivery service for equipment and materials</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sand-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Project Consultation</h4>
                    <p className="text-gray-600 text-sm">Expert advice on tool and material selection</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sand-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Maintenance Support</h4>
                    <p className="text-gray-600 text-sm">On-site equipment support when needed</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sand-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Custom Cutting</h4>
                    <p className="text-gray-600 text-sm">Precision lumber cutting to your specifications</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-oasis-600 to-sand-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Experience the Oasis Difference
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Join thousands of satisfied customers who trust Oasis Equipment Rental 
            for their projects. Contact us today to see how we can help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:8057723335" 
              className="bg-white text-oasis-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center justify-center"
            >
              <Phone className="mr-2 w-5 h-5" />
              Call (805) 772-3335
            </a>
            <Link 
              href="/equipment" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-oasis-600 transition-colors inline-flex items-center justify-center"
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