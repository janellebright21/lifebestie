import { addDaysLocal } from './localDate';

const UNIT_ALIASES: Record<string, string> = {
  cups: 'cup', tablespoons: 'tbsp', tablespoon: 'tbsp', tbsps: 'tbsp',
  teaspoons: 'tsp', teaspoon: 'tsp', tsps: 'tsp',
  pounds: 'lb', pound: 'lb', lbs: 'lb', ounces: 'oz', ounce: 'oz', ozs: 'oz',
  grams: 'g', gram: 'g', kilograms: 'kg', kilogram: 'kg',
  milliliters: 'ml', milliliter: 'ml', liters: 'l', liter: 'l',
  bags: 'bag', jars: 'jar', cans: 'can', boxes: 'box', cloves: 'clove',
};

export function canonicalGroceryUnit(unit?: string): string {
  const key = (unit ?? '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/\.$/, '');
  return Object.prototype.hasOwnProperty.call(UNIT_ALIASES, key) ? UNIT_ALIASES[key]! : key;
}

export function mealIsInGroceryWeek(date: string | null | undefined, start: string): boolean {
  return !!date && date >= start && date < addDaysLocal(start, 7);
}

export function capGrocerySuggestions<T extends { source: string }>(items: T[], total: number): T[] {
  const ingredients = items.filter(item => item.source === 'meal');
  return [...ingredients, ...items.filter(item => item.source !== 'meal').slice(0, Math.max(0, total - ingredients.length))];
}

export function parseGroceryIngredient(line: string): {name: string; quantity?: string; unit?: string} {
  const typed = line.trim();
  const m = typed.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d*\.\d+|\d+)\s+([a-z]+\.?)\s+(.+)$/i);
  if (!m) return { name: typed };
  const unit = canonicalGroceryUnit(m[2]);
  if (!['cup','tbsp','tsp','lb','oz','g','kg','ml','l','bag','jar','can','box','clove'].includes(unit)) return { name: typed };
  return { name: m[3]!.trim(), quantity: m[1], unit };
}

export function groceryQuantity(q?: string): number | null {
  const value = q?.trim() ?? '';
  const frac = value.match(/^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/);
  if (frac) return Number(frac[3]) ? Number(frac[1] ?? 0) + Number(frac[2]) / Number(frac[3]) : null;
  return /^(?:\d+|\d*\.\d+)$/.test(value) ? Number(value) : null;
}

export function groceryUnitLabel(unit: string, quantity?: string): string {
  const canonical = canonicalGroceryUnit(unit);
  if (groceryQuantity(quantity) === 1) return canonical;
  if (canonical === 'box') return 'boxes';
  return ['cup','bag','jar','can','clove'].includes(canonical) ? canonical + 's' : canonical;
}
