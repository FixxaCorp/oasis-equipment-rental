import { Phone, Truck, CheckCircle, Calculator } from 'lucide-react'

const lumberCategories = [
  {
    id: 'framing',
    name: 'Framing Lumber',
    description: 'Structural lumber for framing and construction',
    items: [
      { size: '2x4 x 8\'', grade: 'Stud Grade', price: '$4.95', unit: 'each' },
      { size: '2x4 x 10\'', grade: 'Stud Grade', price: '$6.25', unit: 'each' },
      { size: '2x4 x 12\'', grade: 'Stud Grade', price: '$7.50', unit: 'each' },
      { size: '2x4 x 16\'', grade: 'Stud Grade', price: '$9.95', unit: 'each' },
      { size: '2x6 x 8\'', grade: 'Stud Grade', price: '$8.95', unit: 'each' },
      { size: '2x6 x 10\'', grade: 'Stud Grade', price: '$11.25', unit: 'each' },
      { size: '2x6 x 12\'', grade: 'Stud Grade', price: '$13.50', unit: 'each' },
      { size: '2x8 x 8\'', grade: 'Construction Grade', price: '$15.95', unit: 'each' },
      { size: '2x8 x 10\'', grade: 'Construction Grade', price: '$19.95', unit: 'each' },
      { size: '2x8 x 12\'', grade: 'Construction Grade', price: '$23.95', unit: 'each' },
      { size: '2x10 x 8\'', grade: 'Construction Grade', price: '$22.95', unit: 'each' },
      { size: '2x10 x 10\'', grade: 'Construction Grade', price: '$28.95', unit: 'each' },
      { size: '2x10 x 12\'', grade: 'Construction Grade', price: '$34.95', unit: 'each' },
      { size: '2x12 x 8\'', grade: 'Construction Grade', price: '$32.95', unit: 'each' },
      { size: '2x12 x 10\'', grade: 'Construction Grade', price: '$41.25', unit: 'each' },
      { size: '2x12 x 12\'', grade: 'Construction Grade', price: '$49.50', unit: 'each' },
    ]
  },
  {
    id: 'plywood',
    name: 'Plywood & Panels',
    description: 'Structural and finish plywood sheets',
    items: [
      { size: '1/2" x 4\' x 8\'', grade: 'CDX Plywood', price: '$42.95', unit: 'sheet' },
      { size: '5/8" x 4\' x 8\'', grade: 'CDX Plywood', price: '$48.95', unit: 'sheet' },
      { size: '3/4" x 4\' x 8\'', grade: 'CDX Plywood', price: '$54.95', unit: 'sheet' },
      { size: '1/2" x 4\' x 8\'', grade: 'OSB Sheathing', price: '$28.95', unit: 'sheet' },
      { size: '5/8" x 4\' x 8\'', grade: 'OSB Sheathing', price: '$32.95', unit: 'sheet' },
      { size: '3/4" x 4\' x 8\'', grade: 'OSB Sheathing', price: '$36.95', unit: 'sheet' },
      { size: '1/4" x 4\' x 8\'', grade: 'Birch Plywood', price: '$38.95', unit: 'sheet' },
      { size: '1/2" x 4\' x 8\'', grade: 'Birch Plywood', price: '$65.95', unit: 'sheet' },
      { size: '3/4" x 4\' x 8\'', grade: 'Birch Plywood', price: '$89.95', unit: 'sheet' },
      { size: '1/2" x 4\' x 8\'', grade: 'Pine Plywood', price: '$52.95', unit: 'sheet' },
      { size: '3/4" x 4\' x 8\'', grade: 'Pine Plywood', price: '$72.95', unit: 'sheet' },
      { size: '1/2" x 4\' x 8\'', grade: 'Pressure Treated', price: '$55.95', unit: 'sheet' },
    ]
  },
  {
    id: 'boards',
    name: 'Boards & Planks',
    description: 'Finish lumber and specialty boards',
    items: [
      { size: '1x4 x 8\'', grade: 'Select Pine', price: '$8.95', unit: 'each' },
      { size: '1x4 x 10\'', grade: 'Select Pine', price: '$11.25', unit: 'each' },
      { size: '1x4 x 12\'', grade: 'Select Pine', price: '$13.50', unit: 'each' },
      { size: '1x6 x 8\'', grade: 'Select Pine', price: '$14.95', unit: 'each' },
      { size: '1x6 x 10\'', grade: 'Select Pine', price: '$18.75', unit: 'each' },
      { size: '1x6 x 12\'', grade: 'Select Pine', price: '$22.50', unit: 'each' },
      { size: '1x8 x 8\'', grade: 'Select Pine', price: '$19.95', unit: 'each' },
      { size: '1x8 x 10\'', grade: 'Select Pine', price: '$24.95', unit: 'each' },
      { size: '1x8 x 12\'', grade: 'Select Pine', price: '$29.95', unit: 'each' },
      { size: '1x10 x 8\'', grade: 'Select Pine', price: '$24.95', unit: 'each' },
      { size: '1x10 x 10\'', grade: 'Select Pine', price: '$31.25', unit: 'each' },
      { size: '1x10 x 12\'', grade: 'Select Pine', price: '$37.50', unit: 'each' },
    ]
  },
  {
    id: 'pressure-treated',
    name: 'Pressure Treated',
    description: 'Weather-resistant treated lumber',
    items: [
      { size: '2x4 x 8\'', grade: 'Ground Contact', price: '$7.95', unit: 'each' },
      { size: '2x4 x 10\'', grade: 'Ground Contact', price: '$9.95', unit: 'each' },
      { size: '2x4 x 12\'', grade: 'Ground Contact', price: '$11.95', unit: 'each' },
      { size: '2x6 x 8\'', grade: 'Ground Contact', price: '$14.95', unit: 'each' },
      { size: '2x6 x 10\'', grade: 'Ground Contact', price: '$18.75', unit: 'each' },
      { size: '2x6 x 12\'', grade: 'Ground Contact', price: '$22.50', unit: 'each' },
      { size: '2x8 x 8\'', grade: 'Ground Contact', price: '$24.95', unit: 'each' },
      { size: '2x8 x 10\'', grade: 'Ground Contact', price: '$31.25', unit: 'each' },
      { size: '2x8 x 12\'', grade: 'Ground Contact', price: '$37.50', unit: 'each' },
      { size: '4x4 x 8\'', grade: 'Ground Contact', price: '$18.95', unit: 'each' },
      { size: '4x4 x 10\'', grade: 'Ground Contact', price: '$23.75', unit: 'each' },
      { size: '4x4 x 12\'', grade: 'Ground Contact', price: '$28.50', unit: 'each' },
    ]
  },
  {
    id: 'hardware',
    name: 'Hardware & Fasteners',
    description: 'Nails, screws, bolts, and construction hardware',
    items: [
      { size: '3.5" Deck Screws', grade: 'Stainless Steel', price: '$89.95', unit: '5 lb box' },
      { size: '2.5" Deck Screws', grade: 'Stainless Steel', price: '$75.95', unit: '5 lb box' },
      { size: '3" Wood Screws', grade: 'Self-Drilling', price: '$45.95', unit: '5 lb box' },
      { size: '2" Wood Screws', grade: 'Self-Drilling', price: '$39.95', unit: '5 lb box' },
      { size: '16d Common Nails', grade: 'Galvanized', price: '$85.95', unit: '50 lb box' },
      { size: '8d Common Nails', grade: 'Galvanized', price: '$75.95', unit: '50 lb box' },
      { size: 'Joist Hangers', grade: 'Galvanized', price: '$2.95', unit: 'each' },
      { size: 'Hurricane Ties', grade: 'Galvanized', price: '$3.95', unit: 'each' },
      { size: 'Carriage Bolts 1/2"', grade: 'Galvanized', price: '$4.95', unit: 'each' },
      { size: 'Lag Bolts 1/2"', grade: 'Galvanized', price: '$6.95', unit: 'each' },
      { size: 'Construction Adhesive', grade: 'Heavy Duty', price: '$12.95', unit: 'tube' },
      { size: 'Wood Glue (Titebond)', grade: 'Type II', price: '$19.95', unit: 'gallon' },
    ]
  },
  {
    id: 'specialty',
    name: 'Specialty & Custom',
    description: 'Custom cuts and specialty lumber items',
    items: [
      { size: 'Cedar Fence Pickets', grade: '6\' Western Red Cedar', price: '$8.95', unit: 'each' },
      { size: 'Redwood Decking 2x6', grade: 'Construction Heart', price: '$24.95', unit: 'linear foot' },
      { size: 'Composite Decking', grade: 'Trex Transcend', price: '$8.95', unit: 'linear foot' },
      { size: 'Laminated Beam 3.5"x11.5"', grade: 'Glulam', price: '$18.95', unit: 'linear foot' },
      { size: 'Steel I-Beam 6"', grade: 'Structural Steel', price: '$24.95', unit: 'linear foot' },
      { size: 'Custom Millwork', grade: 'Quote Based', price: 'Quote', unit: 'project' },
      { size: 'Rough Sawn Lumber', grade: 'Local Hardwood', price: 'Quote', unit: 'board foot' },
      { size: 'Reclaimed Lumber', grade: 'Various Species', price: 'Quote', unit: 'board foot' },
    ]
  }
]

export default function LumberPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sand-50 to-oasis-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Quality Lumber & Building Materials
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              From framing lumber to specialty millwork, we stock quality materials for your construction 
              and home improvement projects. Competitive prices with local service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:8057723335" 
                className="bg-sand-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-sand-700 transition-colors inline-flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Get Quote: (805) 772-3335
              </a>
              <div className="flex items-center text-gray-600">
                <Truck className="mr-2 w-5 h-5" />
                <span>Delivery Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lumber Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {lumberCategories.map((category, index) => (
            <div key={category.id} className={`mb-16 ${index > 0 ? 'border-t border-gray-200 pt-16' : ''}`}>
              <div className="mb-8">
                <h2 className="text-3xl lg:text-4xl font-bold text-sand-800 mb-4">
                  {category.name}
                </h2>
                <p className="text-lg text-gray-600">{category.description}</p>
              </div>

              <div className="bg-white rounded-2xl border border-sand-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-sand-50">
                      <tr>
                        <th className="text-left py-4 px-6 font-semibold text-gray-900">Size</th>
                        <th className="text-left py-4 px-6 font-semibold text-gray-900">Grade</th>
                        <th className="text-right py-4 px-6 font-semibold text-gray-900">Price</th>
                        <th className="text-center py-4 px-6 font-semibold text-gray-900">Unit</th>
                        <th className="text-center py-4 px-6 font-semibold text-gray-900">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {category.items.map((item, itemIndex) => (
                        <tr key={itemIndex} className="border-t border-gray-100 hover:bg-sand-25">
                          <td className="py-4 px-6 font-medium text-gray-900">{item.size}</td>
                          <td className="py-4 px-6 text-gray-600">{item.grade}</td>
                          <td className="py-4 px-6 text-right font-bold text-sand-600">{item.price}</td>
                          <td className="py-4 px-6 text-center text-gray-600">{item.unit}</td>
                          <td className="py-4 px-6 text-center">
                            {item.price === 'Quote' ? (
                              <a 
                                href="tel:8057723335"
                                className="bg-gray-600 text-white px-3 py-1 rounded text-sm font-medium hover:bg-gray-700 transition-colors"
                              >
                                Get Quote
                              </a>
                            ) : (
                              <a 
                                href="tel:8057723335"
                                className="bg-sand-600 text-white px-3 py-1 rounded text-sm font-medium hover:bg-sand-700 transition-colors"
                              >
                                Order
                              </a>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services & Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Services */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Services</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sand-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Custom Cutting</h4>
                    <p className="text-gray-600">Precise cuts to your specifications</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sand-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Delivery Service</h4>
                    <p className="text-gray-600">Local delivery for large orders</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sand-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Bulk Discounts</h4>
                    <p className="text-gray-600">Volume pricing for contractors</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sand-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Special Orders</h4>
                    <p className="text-gray-600">Hard-to-find lumber and materials</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-sand-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Expert Advice</h4>
                    <p className="text-gray-600">Material selection guidance</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Calculator & Tips */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Planning Your Project?</h3>
              
              <div className="space-y-6">
                <div className="p-4 bg-sand-50 rounded-lg">
                  <div className="flex items-center mb-3">
                    <Calculator className="w-5 h-5 text-sand-600 mr-2" />
                    <h4 className="font-semibold text-gray-900">Material Calculator</h4>
                  </div>
                  <p className="text-gray-600 mb-3">
                    Need help calculating materials for your project? Our experts can help estimate quantities.
                  </p>
                  <a 
                    href="tel:8057723335"
                    className="text-sand-600 font-semibold hover:text-sand-700"
                  >
                    Call for Free Estimate →
                  </a>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Quick Tips</h4>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li>• Order 10% extra material for waste and cuts</li>
                    <li>• Pressure treated lumber for outdoor projects</li>
                    <li>• Consider delivery for orders over $500</li>
                    <li>• Ask about contractor discounts</li>
                    <li>• Check local building code requirements</li>
                  </ul>
                </div>

                <div className="p-4 bg-oasis-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Contractor Accounts</h4>
                  <p className="text-gray-600 mb-3">
                    Special pricing and terms available for licensed contractors and regular customers.
                  </p>
                  <a 
                    href="tel:8057723335"
                    className="text-oasis-600 font-semibold hover:text-oasis-700"
                  >
                    Learn More →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-sand-600 to-oasis-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
              <p className="text-lg mb-6 opacity-90">
                Call us for a quote, material list, or to place your order
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:8057723335"
                  className="bg-white text-sand-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center justify-center"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Call (805) 772-3335
                </a>
                <a 
                  href="tel:8055283335"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-sand-600 transition-colors inline-flex items-center justify-center"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Los Osos: (805) 528-3335
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}