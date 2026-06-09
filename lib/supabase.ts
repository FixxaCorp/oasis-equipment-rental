import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Customer {
  id: string
  created_at: string
  email: string
  name: string
  phone?: string
  company?: string
  address?: string
  city?: string
  state?: string
  zip?: string
  notes?: string
  is_contractor?: boolean
}

export interface Equipment {
  id: string
  created_at: string
  name: string
  category: string
  daily_rate: number
  weekly_rate: number
  description?: string
  available: boolean
  location: 'morro_bay' | 'los_osos'
  condition?: string
  serial_number?: string
}

export interface Rental {
  id: string
  created_at: string
  customer_id: string
  equipment_id: string
  start_date: string
  end_date: string
  daily_rate: number
  total_cost: number
  status: 'pending' | 'active' | 'completed' | 'cancelled'
  notes?: string
  pickup_location: 'morro_bay' | 'los_osos'
  return_location: 'morro_bay' | 'los_osos'
  delivery_required?: boolean
  delivery_address?: string
}

export interface LumberOrder {
  id: string
  created_at: string
  customer_id: string
  items: Array<{
    item_name: string
    quantity: number
    unit_price: number
    total: number
  }>
  total_cost: number
  status: 'quote' | 'ordered' | 'ready' | 'delivered' | 'completed'
  delivery_required?: boolean
  delivery_address?: string
  pickup_location: 'morro_bay' | 'los_osos'
  notes?: string
}