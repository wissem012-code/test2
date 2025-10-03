export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string
          name: string
          logo_url: string | null
          vat_number: string | null
          kvk_number: string | null
          address: string | null
          iban: string | null
          bic: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          logo_url?: string | null
          vat_number?: string | null
          kvk_number?: string | null
          address?: string | null
          iban?: string | null
          bic?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          logo_url?: string | null
          vat_number?: string | null
          kvk_number?: string | null
          address?: string | null
          iban?: string | null
          bic?: string | null
          created_at?: string
        }
      }
      users: {
        Row: {
          id: string
          company_id: string
          role: 'admin' | 'user' | 'viewer'
          name: string
          company_name: string
          email: string
          phone: string | null
          location: string | null
          kvk_number: string | null
          payment_terms_days: number
          hidden_discount_pct: number
          is_active: boolean
          locale: 'en' | 'nl'
          created_at: string
          last_login_at: string | null
        }
        Insert: {
          id: string
          company_id: string
          role: 'admin' | 'user' | 'viewer'
          name: string
          company_name: string
          email: string
          phone?: string | null
          location?: string | null
          kvk_number?: string | null
          payment_terms_days?: number
          hidden_discount_pct?: number
          is_active?: boolean
          locale?: 'en' | 'nl'
          created_at?: string
          last_login_at?: string | null
        }
        Update: {
          id?: string
          company_id?: string
          role?: 'admin' | 'user' | 'viewer'
          name?: string
          company_name?: string
          email?: string
          phone?: string | null
          location?: string | null
          kvk_number?: string | null
          payment_terms_days?: number
          hidden_discount_pct?: number
          is_active?: boolean
          locale?: 'en' | 'nl'
          created_at?: string
          last_login_at?: string | null
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          photo_url: string | null
          sort_index: number
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          photo_url?: string | null
          sort_index?: number
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          photo_url?: string | null
          sort_index?: number
          is_active?: boolean
          created_at?: string
        }
      }
      items: {
        Row: {
          id: string
          category_id: string
          name: string
          sku: string
          price: number
          extra_price: number
          visible_discount_pct: number
          tax_code: string
          tax_rate_pct: number
          photo_url: string | null
          description: string | null
          invoice_comment: string | null
          is_active: boolean
          is_visible: boolean
          is_out_of_stock: boolean
          stock_qty: number | null
          created_at: string
        }
        Insert: {
          id?: string
          category_id: string
          name: string
          sku: string
          price: number
          extra_price?: number
          visible_discount_pct?: number
          tax_code?: string
          tax_rate_pct?: number
          photo_url?: string | null
          description?: string | null
          invoice_comment?: string | null
          is_active?: boolean
          is_visible?: boolean
          is_out_of_stock?: boolean
          stock_qty?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          category_id?: string
          name?: string
          sku?: string
          price?: number
          extra_price?: number
          visible_discount_pct?: number
          tax_code?: string
          tax_rate_pct?: number
          photo_url?: string | null
          description?: string | null
          invoice_comment?: string | null
          is_active?: boolean
          is_visible?: boolean
          is_out_of_stock?: boolean
          stock_qty?: number | null
          created_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          company_id: string
          user_id: string
          order_number: string
          status_payment: 'paid' | 'unpaid'
          status_delivery: 'delivered' | 'undelivered'
          user_declared_payment_status: 'paid' | 'unpaid' | null
          user_declared_payment_method: 'cash' | 'pin' | null
          user_declared_paid_at: string | null
          currency: string
          subtotal: number
          visible_discounts_total: number
          special_discount_total: number
          tax_total: number
          total: number
          paid_at: string | null
          delivered_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          company_id: string
          user_id: string
          order_number: string
          status_payment?: 'paid' | 'unpaid'
          status_delivery?: 'delivered' | 'undelivered'
          user_declared_payment_status?: 'paid' | 'unpaid' | null
          user_declared_payment_method?: 'cash' | 'pin' | null
          user_declared_paid_at?: string | null
          currency?: string
          subtotal: number
          visible_discounts_total: number
          special_discount_total: number
          tax_total: number
          total: number
          paid_at?: string | null
          delivered_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          user_id?: string
          order_number?: string
          status_payment?: 'paid' | 'unpaid'
          status_delivery?: 'delivered' | 'undelivered'
          user_declared_payment_status?: 'paid' | 'unpaid' | null
          user_declared_payment_method?: 'cash' | 'pin' | null
          user_declared_paid_at?: string | null
          currency?: string
          subtotal?: number
          visible_discounts_total?: number
          special_discount_total?: number
          tax_total?: number
          total?: number
          paid_at?: string | null
          delivered_at?: string | null
          created_at?: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          item_id: string
          item_name_snapshot: string
          item_price_snapshot: number
          visible_discount_pct_snapshot: number
          tax_code_snapshot: string
          tax_rate_pct_snapshot: number
          quantity: number
          line_unit_with_extra: number
          line_visible_discount_amount: number
          line_special_discount_amount: number
          line_net: number
          line_tax: number
          line_gross: number
        }
        Insert: {
          id?: string
          order_id: string
          item_id: string
          item_name_snapshot: string
          item_price_snapshot: number
          visible_discount_pct_snapshot: number
          tax_code_snapshot: string
          tax_rate_pct_snapshot: number
          quantity: number
          line_unit_with_extra: number
          line_visible_discount_amount: number
          line_special_discount_amount: number
          line_net: number
          line_tax: number
          line_gross: number
        }
        Update: {
          id?: string
          order_id?: string
          item_id?: string
          item_name_snapshot?: string
          item_price_snapshot?: number
          visible_discount_pct_snapshot?: number
          tax_code_snapshot?: string
          tax_rate_pct_snapshot?: number
          quantity?: number
          line_unit_with_extra?: number
          line_visible_discount_amount?: number
          line_special_discount_amount?: number
          line_net?: number
          line_tax?: number
          line_gross?: number
        }
      }
      payments: {
        Row: {
          id: string
          order_id: string
          provider: string
          method: 'cash' | 'pin'
          status: 'succeeded' | 'pending' | 'failed'
          amount: number
          currency: string
          transaction_ref: string | null
          paid_at: string
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          provider: string
          method: 'cash' | 'pin'
          status: 'succeeded' | 'pending' | 'failed'
          amount: number
          currency: string
          transaction_ref?: string | null
          paid_at: string
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          provider?: string
          method?: 'cash' | 'pin'
          status?: 'succeeded' | 'pending' | 'failed'
          amount?: number
          currency?: string
          transaction_ref?: string | null
          paid_at?: string
          created_at?: string
        }
      }
      invoices: {
        Row: {
          id: string
          order_id: string
          invoice_number: string
          issue_date: string
          due_date: string
          pdf_url: string | null
          emailed_to_buyer: boolean
          emailed_to_admin: boolean
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          invoice_number: string
          issue_date: string
          due_date: string
          pdf_url?: string | null
          emailed_to_buyer?: boolean
          emailed_to_admin?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          invoice_number?: string
          issue_date?: string
          due_date?: string
          pdf_url?: string | null
          emailed_to_buyer?: boolean
          emailed_to_admin?: boolean
          created_at?: string
        }
      }
      settings: {
        Row: {
          id: string
          company_id: string
          contact_whatsapp: string | null
          email_from: string | null
          email_bcc: string | null
          stock_tracking_enabled: boolean
          low_stock_threshold: number
          epc_qr_enabled: boolean
          default_payment_mode: string
        }
        Insert: {
          id?: string
          company_id: string
          contact_whatsapp?: string | null
          email_from?: string | null
          email_bcc?: string | null
          stock_tracking_enabled?: boolean
          low_stock_threshold?: number
          epc_qr_enabled?: boolean
          default_payment_mode?: string
        }
        Update: {
          id?: string
          company_id?: string
          contact_whatsapp?: string | null
          email_from?: string | null
          email_bcc?: string | null
          stock_tracking_enabled?: boolean
          low_stock_threshold?: number
          epc_qr_enabled?: boolean
          default_payment_mode?: string
        }
      }
      audit_logs: {
        Row: {
          id: string
          actor_user_id: string
          action: string
          entity: string
          entity_id: string
          metadata: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          actor_user_id: string
          action: string
          entity: string
          entity_id: string
          metadata?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          actor_user_id?: string
          action?: string
          entity?: string
          entity_id?: string
          metadata?: Json | null
          created_at?: string
        }
      }
    }
    Views: {
      v_catalog_search: {
        Row: {
          type: 'category' | 'item'
          id: string
          name: string
          category_name: string | null
        }
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_role: 'admin' | 'user' | 'viewer'
      payment_method: 'cash' | 'pin'
      order_status: 'paid' | 'unpaid'
      delivery_status: 'delivered' | 'undelivered'
      payment_status: 'succeeded' | 'pending' | 'failed'
    }
  }
}