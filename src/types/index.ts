export interface Owner {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  notes?: string;
  clinic_id: number;
}

export interface Animal {
  id: number;
  name: string;
  owner_id: number;
  species: string;
  breed: string;
  gender: 'male' | 'female';
  birth_date: string;
  color: string;
  weight: number;
  is_sterilized: boolean;
  photo_id?: number;
  clinic_id: number;
}

export interface Queue {
  id: number;
  queue_code: string;
  animal_id: number;
  animal_name?: string;
  owner_id?: number;
  owner_name?: string;
  status: 'waiting' | 'in_progress' | 'done' | 'cancelled';
  queue_date: string;
  queue_number: number;
  veterinarian_id: number;
  service_type: string;
  notes?: string;
  clinic_id: number;
}

export interface MedicalRecord {
  id: number;
  title: string;
  content: string;
  animal_id: number;
  queue_id?: number;
  record_date: string;
  diagnosis: string;
  treatment: string;
  prescriptions: Array<{ item_id: number; qty: number; dose: string }>;
  weight: number;
  temperature: number;
  veterinarian_id: number;
  next_visit?: string;
  attachments?: number[];
  clinic_id: number;
}

export interface PharmacyItem {
  id: number;
  name: string;
  sku: string;
  category: string;
  unit: string;
  stock: number;
  stock_min: number;
  buy_price: number;
  sell_price: number;
  expiry_date: string;
  description?: string;
  clinic_id: number;
}

export interface Transaction {
  id: number;
  invoice_number: string;
  type: 'pharmacy' | 'service' | 'mixed';
  items: Array<{ item_id: number; qty: number; price: number; subtotal: number }>;
  animal_id?: number;
  total: number;
  payment_method: 'cash' | 'transfer' | 'qris';
  payment_status: 'paid' | 'unpaid' | 'refunded';
  transaction_date: string;
  cashier_id: number;
  clinic_id: number;
}

export interface Package {
  id: number;
  name: string;
  duration: 'monthly' | 'yearly' | 'lifetime';
  price: number;
  max_animals: number;
  max_users: number;
  features: string[];
}

export interface Subscription {
  id: number;
  clinic_id: number;
  package_id: number;
  status: 'active' | 'expired' | 'pending_payment';
  start_date: string;
  end_date?: string;
  payment_proof?: number;
}

export interface ClinicSettings {
  clinic_name: string;
  clinic_address: string;
  clinic_phone: string;
  clinic_email: string;
  operating_hours: Record<string, string>;
  logo_id?: number;
}

export interface ClinicUser {
  ID: number;
  display_name: string;
  user_email: string;
  roles: string[];
}
