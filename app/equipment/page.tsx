import { Search, Filter, Phone, Clock, CheckCircle } from 'lucide-react'

const equipmentCategories = [
  {
    id: 'construction',
    name: 'Construction Equipment',
    color: 'oasis',
    items: [
      { name: 'Excavator (Mini)', dailyRate: '$295', weeklyRate: '$1,180', description: 'Perfect for small dig jobs, landscaping, and tight spaces' },
      { name: 'Skid Steer Loader', dailyRate: '$265', weeklyRate: '$1,060', description: 'Versatile loader for material handling and site work' },
      { name: 'Concrete Mixer', dailyRate: '$75', weeklyRate: '$300', description: 'Portable mixer for concrete projects' },
      { name: 'Compactor Plate', dailyRate: '$55', weeklyRate: '$220', description: 'Soil and asphalt compaction' },
      { name: 'Jackhammer (Electric)', dailyRate: '$45', weeklyRate: '$180', description: 'Breaking concrete and demolition work' },
      { name: 'Trencher (Walk Behind)', dailyRate: '$185', weeklyRate: '$740', description: 'For digging trenches and laying utilities' },
      { name: 'Dump Trailer (14 ft)', dailyRate: '$125', weeklyRate: '$500', description: 'Heavy-duty hauling and debris removal' },
      { name: 'Scissor Lift (19 ft)', dailyRate: '$225', weeklyRate: '$900', description: 'Indoor/outdoor elevated work platform' },
    ]
  },
  {
    id: 'power-tools',
    name: 'Power Tools & Equipment',
    color: 'sand',
    items: [
      { name: 'Circular Saw (7.25")', dailyRate: '$25', weeklyRate: '$100', description: 'Professional cordless circular saw' },
      { name: 'Miter Saw (12")', dailyRate: '$35', weeklyRate: '$140', description: 'Sliding compound miter saw' },
      { name: 'Table Saw (10")', dailyRate: '$45', weeklyRate: '$180', description: 'Contractor table saw with fence' },
      { name: 'Hammer Drill', dailyRate: '$30', weeklyRate: '$120', description: 'Heavy-duty drilling and chiseling' },
      { name: 'Angle Grinder (7")', dailyRate: '$20', weeklyRate: '$80', description: 'Cutting and grinding metal/concrete' },
      { name: 'Nail Gun (Framing)', dailyRate: '$35', weeklyRate: '$140', description: 'Pneumatic framing nailer' },
      { name: 'Router (Plunge)', dailyRate: '$30', weeklyRate: '$120', description: 'Professional woodworking router' },
      { name: 'Pressure Washer (3000 PSI)', dailyRate: '$65', weeklyRate: '$260', description: 'High-pressure cleaning' },
    ]
  },
  {
    id: 'moving-transport',
    name: 'Moving & Transport',
    color: 'oasis',
    items: [
      { name: 'Moving Truck (10 ft)', dailyRate: '$29.95', weeklyRate: '$149.75', description: 'Perfect for studio to 1-bedroom moves' },
      { name: 'Moving Truck (15 ft)', dailyRate: '$39.95', weeklyRate: '$199.75', description: '1-2 bedroom home moves' },
      { name: 'Moving Truck (20 ft)', dailyRate: '$49.95', weeklyRate: '$249.75', description: '2-3 bedroom home moves' },
      { name: 'Moving Truck (26 ft)', dailyRate: '$59.95', weeklyRate: '$299.75', description: '3-4 bedroom home moves' },
      { name: 'Cargo Trailer (6x12)', dailyRate: '$24.95', weeklyRate: '$124.75', description: 'Enclosed cargo hauling' },
      { name: 'Utility Trailer (5x8)', dailyRate: '$19.95', weeklyRate: '$99.75', description: 'Open trailer for equipment/furniture' },
      { name: 'Car Trailer', dailyRate: '$34.95', weeklyRate: '$174.75', description: 'Auto transport trailer' },
      { name: 'Motorcycle Trailer', dailyRate: '$24.95', weeklyRate: '$124.75', description: 'Secure motorcycle transport' },
    ]
  },
  {
    id: 'landscaping',
    name: 'Landscaping & Outdoor',
    color: 'sand',
    items: [
      { name: 'Chainsaw (18")', dailyRate: '$45', weeklyRate: '$180', description: 'Professional gas chainsaw' },
      { name: 'Wood Chipper', dailyRate: '$195', weeklyRate: '$780', description: 'Self-feeding brush chipper' },
      { name: 'Stump Grinder', dailyRate: '$285', weeklyRate: '$1,140', description: 'Remove stumps up to 18" diameter' },
      { name: 'Aerator (Walk Behind)', dailyRate: '$65', weeklyRate: '$260', description: 'Lawn aeration equipment' },
      { name: 'Sod Cutter', dailyRate: '$125', weeklyRate: '$500', description: 'Remove existing lawn/sod' },
      { name: 'Rototiller (Rear Tine)', dailyRate: '$55', weeklyRate: '$220', description: 'Garden and soil preparation' },
      { name: 'Leaf Blower (Backpack)', dailyRate: '$35', weeklyRate: '$140', description: 'Commercial-grade leaf blower' },
      { name: 'Hedge Trimmer (Gas)', dailyRate: '$30', weeklyRate: '$120', description: 'Professional hedge trimming' },
    ]
  },
  {
    id: 'flooring',
    name: 'Flooring & Restoration',
    color: 'oasis',
    items: [
      { name: 'Floor Sander (Drum)', dailyRate: '$85', weeklyRate: '$340', description: 'Hardwood floor refinishing' },
      { name: 'Floor Edger', dailyRate: '$65', weeklyRate: '$260', description: 'Edge sanding for hardwood floors' },
      { name: 'Tile Saw (10")', dailyRate: '$55', weeklyRate: '$220', description: 'Wet cutting ceramic and stone tile' },
      { name: 'Carpet Cleaner', dailyRate: '$45', weeklyRate: '$180', description: 'Deep clean carpets and upholstery' },
      { name: 'Dehumidifier (Commercial)', dailyRate: '$75', weeklyRate: '$300', description: 'Water damage restoration' },
      { name: 'Floor Buffer/Polisher', dailyRate: '$55', weeklyRate: '$220', description: 'Clean and polish hard floors' },
      { name: 'Laminate Flooring Cutter', dailyRate: '$35', weeklyRate: '$140', description: 'Precision cuts for laminate' },
      { name: 'Vinyl Plank Cutter', dailyRate: '$30', weeklyRate: '$120', description: 'Clean cuts for luxury vinyl' },
    ]
  },
  {
    id: 'safety-access',
    name: 'Safety & Access',
    color: 'sand',
    items: [
      { name: 'Extension Ladder (28 ft)', dailyRate: '$25', weeklyRate: '$100', description: 'Aluminum extension ladder' },
      { name: 'Step Ladder (12 ft)', dailyRate: '$20', weeklyRate: '$80', description: 'Fiberglass step ladder' },
      { name: 'Scaffolding Set (6x6)', dailyRate: '$45', weeklyRate: '$180', description: 'Complete scaffolding system' },
      { name: 'Hard Hats (Set of 10)', dailyRate: '$15', weeklyRate: '$60', description: 'OSHA-compliant safety helmets' },
      { name: 'Safety Harness Kit', dailyRate: '$25', weeklyRate: '$100', description: 'Fall protection equipment' },
      { name: 'Traffic Cones (Set of 12)', dailyRate: '$20', weeklyRate: '$80', description: '28" orange safety cones' },
      { name: 'Caution Tape (500 ft)', dailyRate: '$10', weeklyRate: '$40', description: 'Yellow caution barrier tape' },
      { name: 'LED Work Light (Tripod)', dailyRate: '$25', weeklyRate: '$100', description: 'Bright portable work lighting' },
    ]
  }
]

export default function EquipmentPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-oasis-50 to-sand-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Professional Equipment Rental
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Quality tools and equipment for construction, moving, landscaping, and home improvement projects. 
              Competitive rates with professional service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:8057723335" 
                className="bg-oasis-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-oasis-700 transition-colors inline-flex items-center justify-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Reserve Now: (805) 772-3335
              </a>
              <div className="flex items-center text-gray-600">
                <Clock className="mr-2 w-5 h-5" />
                <span>Available 7 days a week</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {equipmentCategories.map((category, index) => (
            <div key={category.id} className={`mb-16 ${index > 0 ? 'border-t border-gray-200 pt-16' : ''}`}>
              <div className="text-center mb-12">
                <h2 className={`text-3xl lg:text-4xl font-bold mb-4 ${
                  category.color === 'oasis' ? 'text-oasis-800' : 'text-sand-800'
                }`}>
                  {category.name}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.items.map((item, itemIndex) => (
                  <div 
                    key={itemIndex} 
                    className={`bg-white rounded-xl border-2 p-6 hover:shadow-lg transition-shadow ${
                      category.color === 'oasis' 
                        ? 'border-oasis-100 hover:border-oasis-200' 
                        : 'border-sand-100 hover:border-sand-200'
                    }`}
                  >
                    <div className="mb-4">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-500">Daily:</span>
                          <span className={`font-bold ${
                            category.color === 'oasis' ? 'text-oasis-600' : 'text-sand-600'
                          }`}>
                            {item.dailyRate}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-500">Weekly:</span>
                          <span className={`font-bold ${
                            category.color === 'oasis' ? 'text-oasis-600' : 'text-sand-600'
                          }`}>
                            {item.weeklyRate}
                          </span>
                        </div>
                      </div>
                    </div>
                    <a 
                      href="tel:8057723335"
                      className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors text-center block ${
                        category.color === 'oasis'
                          ? 'bg-oasis-600 text-white hover:bg-oasis-700'
                          : 'bg-sand-600 text-white hover:bg-sand-700'
                      }`}
                    >
                      Reserve
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rental Terms */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Rental Terms & Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Rental Policies</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-oasis-600 mr-2 mt-0.5" />
                    Valid ID and credit card required
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-oasis-600 mr-2 mt-0.5" />
                    Security deposit may apply
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-oasis-600 mr-2 mt-0.5" />
                    Damage waiver available
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-oasis-600 mr-2 mt-0.5" />
                    Equipment training provided
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Delivery & Pickup</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-sand-600 mr-2 mt-0.5" />
                    Local delivery available
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-sand-600 mr-2 mt-0.5" />
                    Scheduled pickup service
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-sand-600 mr-2 mt-0.5" />
                    24-hour return (Los Osos)
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-sand-600 mr-2 mt-0.5" />
                    Emergency support available
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Options</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-oasis-600 mr-2 mt-0.5" />
                    Cash, check, or credit card
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-oasis-600 mr-2 mt-0.5" />
                    Business accounts welcome
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-oasis-600 mr-2 mt-0.5" />
                    Weekly/monthly discounts
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-oasis-600 mr-2 mt-0.5" />
                    Contractor rates available
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 p-6 bg-oasis-50 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Need Something Not Listed?</h3>
              <p className="text-gray-600 mb-4">
                We work with a network of equipment suppliers and can often source specialized equipment for your project.
              </p>
              <a 
                href="tel:8057723335"
                className="bg-oasis-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-oasis-700 transition-colors inline-flex items-center"
              >
                <Phone className="mr-2 w-4 h-4" />
                Call to Inquire
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}