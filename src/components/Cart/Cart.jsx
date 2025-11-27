import React from 'react'
import { useCart } from '../../context/CartContext.jsx'
import CartItem from './CartItem.jsx'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart(){
  const { cart, removeItem, clearCart } = useCart()
  const navigate = useNavigate()

  const total = cart.reduce((acc, it) => acc + it.price * it.quantity, 0)

  if(cart.length === 0) return (
    <div>
      <h2>Carrito vacío</h2>
      <p>No hay productos en tu carrito.</p>
      <Link to="/">Ir al catálogo</Link>
    </div>
  )

  return (
    <div>
      <h2>Tu carrito</h2>
      {cart.map(item => (
        <CartItem key={item.id} item={item} onRemove={removeItem} />
      ))}
      <div style={{marginTop:12, fontWeight:700}}>Total: ${total}</div>
      <div style={{marginTop:12, display:'flex', gap:8}}>
        <button className="btn" onClick={() => navigate('/checkout')}>Finalizar compra</button>
        <button className="btn" onClick={() => clearCart()}>Vaciar carrito</button>
      </div>
    </div>
  )
}