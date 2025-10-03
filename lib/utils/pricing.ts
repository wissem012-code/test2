import { Item, User, OrderItem, TaxBreakdown, OrderTotals } from '@/lib/types';

/**
 * Round to 2 decimal places (for currency)
 */
export function roundCurrency(amount: number): number {
  return Math.round(amount * 100) / 100;
}

/**
 * Calculate pricing for a single item line
 * Formula: (base + extra) → visible discount → hidden user discount
 */
export function calculateItemPricing(
  item: Item,
  quantity: number,
  user: User
): {
  unit_for_invoice: number;
  visible_unit: number;
  final_unit_excl_tax: number;
  line_unit_net: number;
  line_net: number;
  line_tax: number;
  line_gross: number;
  line_visible_discount_amount: number;
  line_special_discount_amount: number;
} {
  // Step 1: Base unit for invoice calculation
  const unit_for_invoice = item.price + item.extra_price;
  
  // Step 2: Apply visible item discount
  const visible_unit = unit_for_invoice * (1 - item.visible_discount_pct / 100);
  
  // Step 3: Apply hidden user discount
  const final_unit_excl_tax = visible_unit * (1 - user.hidden_discount_pct / 100);
  
  // Step 4: Round unit price first
  const line_unit_net = roundCurrency(final_unit_excl_tax);
  
  // Step 5: Calculate line totals
  const line_net = roundCurrency(line_unit_net * quantity);
  const line_tax = roundCurrency(line_net * (item.tax_rate_pct / 100));
  const line_gross = line_net + line_tax;
  
  // Calculate discount amounts for display
  const line_visible_discount_amount = roundCurrency(
    (unit_for_invoice - visible_unit) * quantity
  );
  const line_special_discount_amount = roundCurrency(
    (visible_unit - final_unit_excl_tax) * quantity
  );

  return {
    unit_for_invoice,
    visible_unit,
    final_unit_excl_tax,
    line_unit_net,
    line_net,
    line_tax,
    line_gross,
    line_visible_discount_amount,
    line_special_discount_amount,
  };
}

/**
 * Calculate order totals from order items
 */
export function calculateOrderTotals(orderItems: OrderItem[]): OrderTotals {
  const subtotal = roundCurrency(
    orderItems.reduce((sum, item) => sum + item.line_net, 0)
  );
  
  const visible_discounts_total = roundCurrency(
    orderItems.reduce((sum, item) => sum + item.line_visible_discount_amount, 0)
  );
  
  const special_discount_total = roundCurrency(
    orderItems.reduce((sum, item) => sum + item.line_special_discount_amount, 0)
  );

  // Group by tax rate for VAT breakdown
  const taxGroups = new Map<string, { tax_code: string; tax_rate_pct: number; net_amount: number }>();
  
  orderItems.forEach(item => {
    const key = `${item.tax_code_snapshot}-${item.tax_rate_pct_snapshot}`;
    const existing = taxGroups.get(key) || {
      tax_code: item.tax_code_snapshot,
      tax_rate_pct: item.tax_rate_pct_snapshot,
      net_amount: 0
    };
    existing.net_amount += item.line_net;
    taxGroups.set(key, existing);
  });

  // Calculate VAT by group and round each group separately
  const tax_breakdown: TaxBreakdown[] = Array.from(taxGroups.values()).map(group => ({
    tax_code: group.tax_code,
    tax_rate_pct: group.tax_rate_pct,
    net_amount: roundCurrency(group.net_amount),
    tax_amount: roundCurrency(group.net_amount * (group.tax_rate_pct / 100))
  }));

  const tax_total = roundCurrency(
    tax_breakdown.reduce((sum, breakdown) => sum + breakdown.tax_amount, 0)
  );

  const total = subtotal + tax_total;

  return {
    subtotal,
    visible_discounts_total,
    special_discount_total,
    tax_breakdown,
    tax_total,
    total,
  };
}

/**
 * Get app display price (base price with only visible discount)
 */
export function getAppDisplayPrice(item: Item): number {
  const unit_with_visible_discount = item.price * (1 - item.visible_discount_pct / 100);
  return roundCurrency(unit_with_visible_discount);
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number, locale: 'en' | 'nl' = 'en'): string {
  return new Intl.NumberFormat(locale === 'nl' ? 'nl-NL' : 'en-US', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format percentage for display
 */
export function formatPercentage(percentage: number, locale: 'en' | 'nl' = 'en'): string {
  return new Intl.NumberFormat(locale === 'nl' ? 'nl-NL' : 'en-US', {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(percentage / 100);
}