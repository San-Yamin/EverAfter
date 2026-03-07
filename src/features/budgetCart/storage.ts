export type BudgetCartItem = {
  id: string
  title: string
  categoryId: string
  vendorName?: string
  price: number
  basePrice?: number
  computedTotal?: number
  selectedAddOns?: { id: string; label: string; price: number }[]
  imageUrl?: string
  addedAt: number
}

export const BUDGET_CART_STORAGE_KEY = 'everafter_budget_cart_v1'

function sanitizeItem(input: unknown): BudgetCartItem | null {
  if (!input || typeof input !== 'object') return null

  const candidate = input as Partial<BudgetCartItem>
  if (typeof candidate.id !== 'string' || candidate.id.trim().length === 0) return null
  if (typeof candidate.title !== 'string' || candidate.title.trim().length === 0) return null
  if (typeof candidate.categoryId !== 'string' || candidate.categoryId.trim().length === 0) return null
  if (typeof candidate.price !== 'number' || !Number.isFinite(candidate.price)) return null
  if (typeof candidate.addedAt !== 'number' || !Number.isFinite(candidate.addedAt)) return null

  return {
    id: candidate.id,
    title: candidate.title,
    categoryId: candidate.categoryId,
    vendorName: typeof candidate.vendorName === 'string' ? candidate.vendorName : undefined,
    price: candidate.price,
    basePrice: typeof candidate.basePrice === 'number' && Number.isFinite(candidate.basePrice) ? candidate.basePrice : undefined,
    computedTotal:
      typeof candidate.computedTotal === 'number' && Number.isFinite(candidate.computedTotal) ? candidate.computedTotal : undefined,
    selectedAddOns: Array.isArray(candidate.selectedAddOns)
      ? candidate.selectedAddOns
          .filter((entry: unknown) => {
            if (!entry || typeof entry !== 'object') return false
            const option = entry as { id?: string; label?: string; price?: number }
            return typeof option.id === 'string' && typeof option.label === 'string' && typeof option.price === 'number'
          })
          .map((entry) => {
            const option = entry as { id: string; label: string; price: number }
            return { id: option.id, label: option.label, price: option.price }
          })
      : undefined,
    imageUrl: typeof candidate.imageUrl === 'string' ? candidate.imageUrl : undefined,
    addedAt: candidate.addedAt,
  }
}

export function getBudgetCart(): BudgetCartItem[] {
  if (typeof window === 'undefined') return []

  try {
    const raw = JSON.parse(window.localStorage.getItem(BUDGET_CART_STORAGE_KEY) || '[]')
    if (!Array.isArray(raw)) return []

    return raw
      .map((entry) => sanitizeItem(entry))
      .filter((entry): entry is BudgetCartItem => entry !== null)
      .slice(0, 200)
  } catch {
    return []
  }
}

function writeBudgetCart(items: BudgetCartItem[]): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(BUDGET_CART_STORAGE_KEY, JSON.stringify(items.slice(0, 200)))
}

export function addToBudgetCart(item: BudgetCartItem): BudgetCartItem[] {
  const current = getBudgetCart()
  const exists = current.some((entry) => entry.id === item.id)
  if (exists) return current

  const next = [...current, item]
  writeBudgetCart(next)
  return next
}

export function removeFromBudgetCart(cartItemId: string): BudgetCartItem[] {
  if (typeof window === 'undefined') return []

  try {
    const rawCart = JSON.parse(window.localStorage.getItem(BUDGET_CART_STORAGE_KEY) || '[]')
    const safeCart = Array.isArray(rawCart)
      ? rawCart.map((entry) => sanitizeItem(entry)).filter((entry): entry is BudgetCartItem => entry !== null)
      : []

    const updatedCart = safeCart.filter((item) => item.id !== cartItemId)
    window.localStorage.setItem(BUDGET_CART_STORAGE_KEY, JSON.stringify(updatedCart))
    return updatedCart
  } catch {
    window.localStorage.setItem(BUDGET_CART_STORAGE_KEY, JSON.stringify([]))
    return []
  }
}

export function clearBudgetCart(): void {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(BUDGET_CART_STORAGE_KEY)
}
