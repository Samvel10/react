import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cartSlice'
import favoritesReducer from '../features/favorites/favoritesSlice'
import { readStorage, writeStorage } from '../utils/storage'

const savedCart = readStorage('golden-crust-cart', { items: [], total: 0 })
const savedFavorites = readStorage('golden-crust-favorites', [])

export const store = configureStore({
  reducer: { cart: cartReducer, favorites: favoritesReducer },
  preloadedState: { cart: savedCart, favorites: savedFavorites },
})

store.subscribe(() => {
  const state = store.getState()
  writeStorage('golden-crust-cart', state.cart)
  writeStorage('golden-crust-favorites', state.favorites)
})
