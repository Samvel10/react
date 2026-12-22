import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import NotFound from './pages/NotFound'

export default function App() {
  return <Routes><Route element={<Layout />}><Route path="/" element={<Home />} /><Route path="/shop" element={<Shop />} /><Route path="/product/:id" element={<ProductDetails />} /><Route path="/favorites" element={<ProtectedRoute><div /></ProtectedRoute>} /><Route path="/cart" element={<ProtectedRoute><div /></ProtectedRoute>} /><Route path="/account" element={<ProtectedRoute><div /></ProtectedRoute>} /><Route path="*" element={<NotFound />} /></Route></Routes>
}
