import { Phone, Mail, Award, Users, Clock } from 'lucide-react'

const teamMembers = [
  {
    name: 'Mike Rodriguez',
    position: 'Owner & General Manager',
    location: 'Morro Bay',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Mike has been leading Oasis Equipment Rental for over 15 years. With extensive experience in construction and equipment, he ensures our customers get the right tools for every job.',
    specialties: ['Equipment Selection', 'Project Planning', 'Heavy Machinery'],
    phone: '(805) 772-3335',
    email: 'mike@oasisequipment.com'
  },
  {
    name: 'Sarah Chen',
    position: 'Operations Manager',
    location: 'Los Osos',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Sarah manages our Los Osos location and U-Haul partnership. Her attention to detail and customer service excellence have made her a customer favorite.',
    specialties: ['U-Haul Services', 'Moving Solutions', 'Customer Service'],
    phone: '(805) 528-3335',
    email: 'sarah@oasisequipment.com'
  },
  {
    name: 'Tom Williams',
    position: 'Equipment Specialist',
    location: 'Morro Bay',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Tom is our go-to expert for power tools and construction equipment. With 20+ years in the trades, he provides invaluable technical guidance to our customers.',
    specialties: ['Power Tools', 'Safety Training', 'Equipment Maintenance'],
    phone: '(805) 772-3335',
    email: 'tom@oasisequipment.com'
  },
  {
    name: 'Lisa Martinez',
    position: 'Lumber & Materials Specialist',
    location: 'Morro Bay',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Lisa oversees our lumber department and helps customers select the right materials for their projects. Her expertise in building materials is unmatched.',
    specialties: ['Lumber Selection', 'Building Materials', 'Project Estimation'],
    phone: '(805) 772-3335',
    email: 'lisa@oasisequipment.com'
  },
  {
    name: 'Carlos Hernandez',
    position: 'Delivery Coordinator',
    location: 'Both Locations',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Carlos manages our delivery services and ensures equipment and materials reach customers safely and on time. His reliability is legendary among our regular customers.',
    specialties: ['Delivery Services', 'Logistics', 'Equipment Transport'],
    phone: '(805) 772-3335',
    email: 'carlos@oasisequipment.com'
  },
  {
    name: 'Jennifer Park',
    position: 'Customer Service Representative',
    location: 'Los Osos',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Jennifer handles reservations, customer inquiries, and ensures every customer has a positive experience with Oasis Equipment Rental.',
    specialties: ['Reservations', 'Customer Support', 'Administrative Services'],
    phone: '(805) 528-3335',
    email: 'jennifer@oasisequipment.com'
  }
]

export default function TeamPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-oasis-50 to-sand-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Expert Team
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              The knowledgeable professionals who make Oasis Equipment Rental 
              the Central Coast's most trusted equipment rental company.
            </p>
            <div className="flex justify-center space-x-8 text-center">
              <div>
                <div className="text-3xl font-bold text-oasis-600">25+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-sand-600">6</div>
                <div className="text-gray-600">Expert Staff</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-oasis-600">2</div>
                <div className="text-gray-600">Locations</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h3>
                      <p className="text-lg text-oasis-600 font-semibold mb-2">{member.position}</p>
                      <p className="text-sm text-gray-500 mb-4">{member.location}</p>
                      
                      <p className="text-gray-600 mb-6 leading-relaxed">{member.bio}</p>
                      
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                        <div className="flex flex-wrap gap-2">
                          {member.specialties.map((specialty, specIndex) => (
                            <span 
                              key={specIndex}
                              className="px-3 py-1 bg-oasis-100 text-oasis-800 rounded-full text-sm font-medium"
                            >
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center text-gray-600">
                          <Phone className="w-4 h-4 mr-2 text-oasis-600" />
                          <a href={`tel:${member.phone.replace(/[^0-9]/g, '')}`} className="hover:text-oasis-600">
                            {member.phone}
                          </a>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Mail className="w-4 h-4 mr-2 text-oasis-600" />
                          <a href={`mailto:${member.email}`} className="hover:text-oasis-600">
                            {member.email}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Makes Our Team Special
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team members bring decades of combined experience and a shared commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-oasis-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Industry Expertise</h3>
              <p className="text-gray-600">
                Our team members have extensive hands-on experience in construction, landscaping, 
                and home improvement, giving them real-world knowledge to help with your projects.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-sand-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Customer First</h3>
              <p className="text-gray-600">
                Every team member is trained to prioritize customer satisfaction, ensuring you get 
                personalized service and solutions that fit your specific needs.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-oasis-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Always Available</h3>
              <p className="text-gray-600">
                Our team is here when you need us, with extended hours, emergency support, 
                and knowledgeable staff at both locations ready to help.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-oasis-600 to-sand-600 rounded-2xl p-8 lg:p-12 text-white">
            <div className="text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Get Expert Advice for Your Project
              </h2>
              <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
                Our experienced team is ready to help you select the right equipment, 
                plan your project, and ensure success from start to finish.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2">Morro Bay Location</h3>
                  <p className="opacity-90 mb-3">540 Morro Road, Morro Bay, CA</p>
                  <a 
                    href="tel:8057723335"
                    className="bg-white text-oasis-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center"
                  >
                    <Phone className="mr-2 w-4 h-4" />
                    (805) 772-3335
                  </a>
                </div>
                
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2">Los Osos Location</h3>
                  <p className="opacity-90 mb-3">2101 9th Street, Los Osos, CA</p>
                  <a 
                    href="tel:8055283335"
                    className="bg-white text-sand-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center"
                  >
                    <Phone className="mr-2 w-4 h-4" />
                    (805) 528-3335
                  </a>
                </div>
              </div>

              <div className="text-center">
                <p className="text-lg opacity-90 mb-4">
                  Monday-Friday: 7:00 AM - 5:00 PM | Saturday: 8:00 AM - 5:00 PM
                </p>
                <p className="opacity-75">
                  Emergency support available | 24-hour return at Los Osos
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}