import { describe, expect, it } from 'vitest'
import cartReducer, { addToCart, clearCart, decreaseQuantity, removeFromCart } from './cartSlice'

const product = { id: 'classic-sourdough', name: 'Classic Sourdough', price: 8.5, image: '/bread.jpg' }

describe('cartSlice', () => {
  it('adds a product and combines repeated additions into one line item', () => {
    let state = cartReducer(undefined, addToCart(product))
    state = cartReducer(state, addToCart(product))

    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(2)
    expect(state.total).toBe(17)
  })

  it('does not decrease a line item below one and removes it explicitly', () => {
    let state = cartReducer(undefined, addToCart(product))
    state = cartReducer(state, decreaseQuantity(product.id))
    expect(state.items[0].quantity).toBe(1)

    state = cartReducer(state, removeFromCart(product.id))
    expect(state.items).toEqual([])
    expect(state.total).toBe(0)
  })

  it('clears all items', () => {
    const state = cartReducer({ items: [product], total: 8.5 }, clearCart())
    expect(state).toEqual({ items: [], total: 0 })
  })
})
