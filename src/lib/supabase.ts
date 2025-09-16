import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/supabase'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Helper functions for common operations
export const supabaseHelpers = {
  // Orders
  async getOrders() {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        customer:customers(*),
        shipping_address:addresses(*),
        order_items(*,
          product:products(*)
        ),
        payment:payments(*)
      `)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  async getOrderById(id: string) {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        customer:customers(*),
        shipping_address:addresses(*),
        order_items(*,
          product:products(*)
        ),
        payment:payments(*)
      `)
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  async updateOrderStatus(id: string, status: string, notes?: string) {
    const { data, error } = await supabase
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error

    // Log status change
    await supabase
      .from('order_status_history')
      .insert({
        order_id: id,
        new_status: status,
        notes,
        changed_by: 'admin'
      })
    
    return data
  },

  // Products
  async getProducts() {
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        category:categories(*),
        product_sizes(*),
        product_finishes(*)
      `)
      .eq('is_active', true)
      .order('name')
    
    if (error) throw error
    return data
  },

  async getCategories() {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('name')
    
    if (error) throw error
    return data
  },

  // Customers
  async getCustomers() {
    const { data, error } = await supabase
      .from('customers')
      .select(`
        *,
        addresses(*)
      `)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  async createCustomer(customerData: any) {
    const { data, error } = await supabase
      .from('customers')
      .insert(customerData)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Create order
  async createOrder(orderData: {
    customer: any,
    items: any[],
    shipping_address: any,
    notes?: string
  }) {
    // First, create or get customer
    let customer = orderData.customer
    if (!customer.id) {
      customer = await this.createCustomer(customer)
    }

    // Create shipping address
    const { data: address, error: addressError } = await supabase
      .from('addresses')
      .insert({
        customer_id: customer.id,
        ...orderData.shipping_address
      })
      .select()
      .single()

    if (addressError) throw addressError

    // Calculate totals
    const subtotal = orderData.items.reduce((sum, item) => {
      const area = item.width_cm * item.height_cm
      return sum + (area * item.unit_price * item.quantity)
    }, 0)

    const vatRate = 19
    const vatAmount = subtotal * (vatRate / 100)
    const total = subtotal + vatAmount

    // Create order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        customer_id: customer.id,
        shipping_address_id: address.id,
        subtotal,
        vat_rate: vatRate,
        vat_amount: vatAmount,
        total,
        notes: orderData.notes
      })
      .select()
      .single()

    if (orderError) throw orderError

    // Create order items
    const orderItems = orderData.items.map(item => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      width_cm: item.width_cm,
      height_cm: item.height_cm,
      unit_price: item.unit_price,
      specifications: item.specifications,
      file_url: item.file_url
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) throw itemsError

    // Create payment record
    const { error: paymentError } = await supabase
      .from('payments')
      .insert({
        order_id: order.id,
        payment_method: 'pending',
        amount: total,
        invoice_number: `INV-${order.order_number}`
      })

    if (paymentError) throw paymentError

    return order
  },

  // Analytics
  async getOrderStats() {
    const { data, error } = await supabase
      .from('orders')
      .select('status, total, created_at')
    
    if (error) throw error

    const stats = {
      total_orders: data.length,
      total_revenue: data.reduce((sum, order) => sum + order.total, 0),
      pending_orders: data.filter(o => o.status === 'pending').length,
      processing_orders: data.filter(o => o.status === 'processing').length,
      completed_orders: data.filter(o => o.status === 'completed').length,
      cancelled_orders: data.filter(o => o.status === 'cancelled').length,
    }

    return stats
  }
}