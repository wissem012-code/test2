export type Role = 'admin' | 'user' | 'viewer';

export type PaymentMethod = 'cash' | 'pin';

export type OrderStatus = 'paid' | 'unpaid';

export type DeliveryStatus = 'delivered' | 'undelivered';

export type PaymentStatus = 'succeeded' | 'pending' | 'failed';

export type Currency = 'EUR';

export type Locale = 'en' | 'nl';

export interface Company {
  id: string;
  name: string;
  logo_url?: string;
  vat_number?: string;
  kvk_number?: string;
  address?: string;
  iban?: string;
  bic?: string;
  created_at: string;
}

export interface User {
  id: string;
  company_id: string;
  role: Role;
  name: string;
  company_name: string;
  email: string;
  phone?: string;
  location?: string;
  kvk_number?: string;
  payment_terms_days: number; // 0 or 7
  password_hash?: string;
  hidden_discount_pct: number;
  is_active: boolean;
  locale: Locale;
  created_at: string;
  last_login_at?: string;
  company?: Company;
}

export interface Category {
  id: string;
  name: string;
  photo_url?: string;
  sort_index: number;
  is_active: boolean;
  created_at: string;
}

export interface Item {
  id: string;
  category_id: string;
  name: string;
  sku: string;
  price: number;
  extra_price: number;
  visible_discount_pct: number;
  tax_code: string;
  tax_rate_pct: number;
  photo_url?: string;
  description?: string;
  invoice_comment?: string;
  is_active: boolean;
  is_visible: boolean;
  is_out_of_stock: boolean;
  stock_qty?: number;
  created_at: string;
  category?: Category;
}

export interface Order {
  id: string;
  company_id: string;
  user_id: string;
  order_number: string;
  status_payment: OrderStatus;
  status_delivery: DeliveryStatus;
  user_declared_payment_status?: OrderStatus;
  user_declared_payment_method?: PaymentMethod;
  user_declared_paid_at?: string;
  currency: Currency;
  subtotal: number;
  visible_discounts_total: number;
  special_discount_total: number;
  tax_total: number;
  total: number;
  paid_at?: string;
  delivered_at?: string;
  created_at: string;
  user?: User;
  order_items?: OrderItem[];
  invoice?: Invoice;
}

export interface OrderItem {
  id: string;
  order_id: string;
  item_id: string;
  item_name_snapshot: string;
  item_price_snapshot: number;
  visible_discount_pct_snapshot: number;
  tax_code_snapshot: string;
  tax_rate_pct_snapshot: number;
  quantity: number;
  line_unit_with_extra: number;
  line_visible_discount_amount: number;
  line_special_discount_amount: number;
  line_net: number;
  line_tax: number;
  line_gross: number;
  item?: Item;
}

export interface Payment {
  id: string;
  order_id: string;
  provider: string;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  currency: Currency;
  transaction_ref?: string;
  paid_at: string;
  created_at: string;
}

export interface Invoice {
  id: string;
  order_id: string;
  invoice_number: string;
  issue_date: string;
  due_date: string;
  pdf_url?: string;
  emailed_to_buyer: boolean;
  emailed_to_admin: boolean;
  created_at: string;
  order?: Order;
}

export interface Settings {
  id: string;
  company_id: string;
  contact_whatsapp?: string;
  email_from?: string;
  email_bcc?: string;
  stock_tracking_enabled: boolean;
  low_stock_threshold: number;
  epc_qr_enabled: boolean;
  default_payment_mode: string;
}

export interface AuditLog {
  id: string;
  actor_user_id: string;
  action: string;
  entity: string;
  entity_id: string;
  metadata?: Record<string, any>;
  created_at: string;
}

export interface CartItem {
  item: Item;
  quantity: number;
}

export interface PricingCalculation {
  unit_for_invoice: number;
  visible_unit: number;
  final_unit_excl_tax: number;
  line_unit_net: number;
  line_net: number;
  line_tax: number;
  line_gross: number;
}

export interface TaxBreakdown {
  tax_code: string;
  tax_rate_pct: number;
  net_amount: number;
  tax_amount: number;
}

export interface OrderTotals {
  subtotal: number;
  visible_discounts_total: number;
  special_discount_total: number;
  tax_breakdown: TaxBreakdown[];
  tax_total: number;
  total: number;
}

export interface MonthlyIncomeReport {
  total: number;
  pin_total: number;
  cash_total: number;
  unpaid_total: number;
  by_day: Array<{
    date: string;
    total: number;
    pin_total: number;
    cash_total: number;
  }>;
}

export interface ItemsSoldReport {
  items: Array<{
    item_id: string;
    item_name: string;
    category_name: string;
    quantity_sold: number;
    total_revenue: number;
    paid_revenue: number;
    unpaid_revenue: number;
  }>;
}