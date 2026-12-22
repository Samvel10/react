import { createSlice } from '@reduxjs/toolkit'

const initialState = { items: [], total: 0 }

function withTotal(items) {
  return { items, total: Number(items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)) }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload
      const existing = state.items.find((item) => item.id === product.id)
      if (existing) existing.quantity += 1
      else state.items.push({ ...product, quantity: 1 })
      state.total = Number(state.items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2))
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find((product) => product.id === action.payload)
      if (item) item.quantity += 1
      state.total = Number(state.items.reduce((sum, product) => sum + product.price * product.quantity, 0).toFixed(2))
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find((product) => product.id === action.payload)
      if (item && item.quantity > 1) item.quantity -= 1
      state.total = Number(state.items.reduce((sum, product) => sum + product.price * product.quantity, 0).toFixed(2))
    },
    removeFromCart: (state, action) => withTotal(state.items.filter((product) => product.id !== action.payload)),
    clearCart: () => initialState,
  },
})

export const { addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = cartSlice.actions
export default cartSlice.reducer
