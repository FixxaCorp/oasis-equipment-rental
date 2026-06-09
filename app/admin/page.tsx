'use client'

import { useState, useEffect } from 'react'
import { supabase, type Customer, type Equipment, type Rental } from '@/lib/supabase'
import { BarChart3, Users, Wrench, DollarSign, Calendar, Plus, Search, Filter } from 'lucide-react'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [customers, setCustomers] = useState<Customer[]>([])
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [rentals, setRentals] = useState<Rental[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  // Dashboard stats
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalEquipment: 0,
    activeRentals: 0,
    monthlyRevenue: 0
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch customers
      const { data: customersData } = await supabase
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false })
      
      // Fetch equipment
      const { data: equipmentData } = await supabase
        .from('equipment')
        .select('*')
        .order('name')
      
      // Fetch rentals
      const { data: rentalsData } = await supabase
        .from('rentals')
        .select(`
          *,
          customers (name, email),
          equipment (name, category)
        `)
        .order('created_at', { ascending: false })

      setCustomers(customersData || [])
      setEquipment(equipmentData || [])
      setRentals(rentalsData || [])

      // Calculate stats
      const activeRentalsCount = (rentalsData || []).filter(r => r.status === 'active').length
      const monthlyRevenue = (rentalsData || [])
        .filter(r => {
          const rentalDate = new Date(r.created_at)
          const currentMonth = new Date().getMonth()
          return rentalDate.getMonth() === currentMonth && r.status !== 'cancelled'
        })
        .reduce((sum, r) => sum + r.total_cost, 0)

      setStats({
        totalCustomers: customersData?.length || 0,
        totalEquipment: equipmentData?.length || 0,
        activeRentals: activeRentalsCount,
        monthlyRevenue
      })

    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className={`text-2xl font-bold ${color}`}>{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
          color.includes('oasis') ? 'bg-oasis-100' : 
          color.includes('sand') ? 'bg-sand-100' : 'bg-gray-100'
        }`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="min-h-screen pt-16 bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-oasis-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage customers, equipment, and rentals</p>
        </div>

        {/* Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'customers', label: 'Customers', icon: Users },
                { id: 'equipment', label: 'Equipment', icon: Wrench },
                { id: 'rentals', label: 'Rentals', icon: Calendar }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-oasis-500 text-oasis-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Customers"
                value={stats.totalCustomers}
                icon={Users}
                color="text-oasis-600"
              />
              <StatCard
                title="Equipment Items"
                value={stats.totalEquipment}
                icon={Wrench}
                color="text-sand-600"
              />
              <StatCard
                title="Active Rentals"
                value={stats.activeRentals}
                icon={Calendar}
                color="text-oasis-600"
              />
              <StatCard
                title="Monthly Revenue"
                value={`$${stats.monthlyRevenue.toLocaleString()}`}
                icon={DollarSign}
                color="text-green-600"
              />
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Rentals</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Customer</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Equipment</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Dates</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rentals.slice(0, 10).map((rental: any) => (
                      <tr key={rental.id} className="border-b border-gray-100">
                        <td className="py-3 px-4 text-gray-900">{rental.customers?.name}</td>
                        <td className="py-3 px-4 text-gray-600">{rental.equipment?.name}</td>
                        <td className="py-3 px-4 text-gray-600">
                          {new Date(rental.start_date).toLocaleDateString()} - {new Date(rental.end_date).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            rental.status === 'active' ? 'bg-green-100 text-green-800' :
                            rental.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            rental.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {rental.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-medium text-gray-900">${rental.total_cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-oasis-500 focus:border-oasis-500"
                />
              </div>
              <button className="bg-oasis-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-oasis-700 transition-colors flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                Add Customer
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Name</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Email</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Phone</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Company</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers
                      .filter(customer => 
                        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        customer.email.toLowerCase().includes(searchTerm.toLowerCase())
                      )
                      .map((customer) => (
                        <tr key={customer.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-6 font-medium text-gray-900">{customer.name}</td>
                          <td className="py-4 px-6 text-gray-600">{customer.email}</td>
                          <td className="py-4 px-6 text-gray-600">{customer.phone || '-'}</td>
                          <td className="py-4 px-6 text-gray-600">{customer.company || '-'}</td>
                          <td className="py-4 px-6 text-gray-600">
                            {new Date(customer.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Equipment Tab */}
        {activeTab === 'equipment' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search equipment..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-oasis-500 focus:border-oasis-500"
                />
              </div>
              <button className="bg-oasis-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-oasis-700 transition-colors flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                Add Equipment
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Name</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Category</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Daily Rate</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Weekly Rate</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Location</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {equipment
                      .filter(item => 
                        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        item.category.toLowerCase().includes(searchTerm.toLowerCase())
                      )
                      .map((item) => (
                        <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-6 font-medium text-gray-900">{item.name}</td>
                          <td className="py-4 px-6 text-gray-600">{item.category}</td>
                          <td className="py-4 px-6 text-gray-900">${item.daily_rate}</td>
                          <td className="py-4 px-6 text-gray-900">${item.weekly_rate}</td>
                          <td className="py-4 px-6 text-gray-600">
                            {item.location === 'morro_bay' ? 'Morro Bay' : 'Los Osos'}
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              item.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {item.available ? 'Available' : 'Rented'}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Rentals Tab */}
        {activeTab === 'rentals' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search rentals..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-oasis-500 focus:border-oasis-500"
                  />
                </div>
              </div>
              <button className="bg-oasis-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-oasis-700 transition-colors flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                New Rental
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Customer</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Equipment</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Start Date</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">End Date</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Status</th>
                      <th className="text-left py-4 px-6 font-medium text-gray-600">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rentals.map((rental: any) => (
                      <tr key={rental.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-6 font-medium text-gray-900">{rental.customers?.name}</td>
                        <td className="py-4 px-6 text-gray-600">{rental.equipment?.name}</td>
                        <td className="py-4 px-6 text-gray-600">{new Date(rental.start_date).toLocaleDateString()}</td>
                        <td className="py-4 px-6 text-gray-600">{new Date(rental.end_date).toLocaleDateString()}</td>
                        <td className="py-4 px-6">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            rental.status === 'active' ? 'bg-green-100 text-green-800' :
                            rental.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            rental.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {rental.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 font-medium text-gray-900">${rental.total_cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}