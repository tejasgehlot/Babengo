import { create } from 'zustand'
import type { Product } from './data'

export interface CartLine { product: Product; size: string; qty: number; autoship: boolean }
export interface PetProfile { name: string; type: string; breed: string; birthday: string; weight: string }

export type Panel = 'none' | 'cart' | 'search' | 'checkout' | 'track' | 'chat' | 'profile'

interface State {
  cart: CartLine[]
  panel: Panel
  product: Product | null
  profile: PetProfile | null
  points: number
  bundle: Product[]
  filters: { pet: string; life: string; diet: string }
  setPanel: (p: Panel) => void
  openProduct: (p: Product | null) => void
  add: (p: Product, size: string, autoship?: boolean) => void
  setQty: (id: string, size: string, qty: number) => void
  clear: () => void
  setProfile: (p: PetProfile) => void
  addPoints: (n: number) => void
  toggleBundle: (p: Product) => void
  setFilter: (k: 'pet' | 'life' | 'diet', v: string) => void
}

export const useStore = create<State>((set) => ({
  cart: [],
  panel: 'none',
  product: null,
  profile: null,
  points: 120,
  bundle: [],
  filters: { pet: 'All', life: 'All', diet: 'All' },
  setPanel: (panel) => set({ panel }),
  openProduct: (product) => set({ product }),
  add: (p, size, autoship = false) =>
    set((s) => {
      const i = s.cart.findIndex((l) => l.product.id === p.id && l.size === size)
      if (i >= 0) {
        const cart = [...s.cart]
        cart[i] = { ...cart[i], qty: cart[i].qty + 1, autoship: autoship || cart[i].autoship }
        return { cart, panel: 'cart' }
      }
      return { cart: [...s.cart, { product: p, size, qty: 1, autoship }], panel: 'cart' }
    }),
  setQty: (id, size, qty) =>
    set((s) => ({
      cart: s.cart
        .map((l) => (l.product.id === id && l.size === size ? { ...l, qty } : l))
        .filter((l) => l.qty > 0),
    })),
  clear: () => set({ cart: [] }),
  setProfile: (profile) => set({ profile }),
  addPoints: (n) => set((s) => ({ points: s.points + n })),
  toggleBundle: (p) =>
    set((s) => ({
      bundle: s.bundle.find((b) => b.id === p.id) ? s.bundle.filter((b) => b.id !== p.id) : s.bundle.length < 4 ? [...s.bundle, p] : s.bundle,
    })),
  setFilter: (k, v) => set((s) => ({ filters: { ...s.filters, [k]: v } })),
}))

export const lineTotal = (l: CartLine) => Math.round(l.product.price * l.qty * (l.autoship ? 0.9 : 1))
