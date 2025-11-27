import React, { useState } from 'react'
import { useCart } from '../../context/CartContext.jsx'
import { createOrder } from '../../services/orders.js'
import { useNavigate } from 'react-router-dom'

export default function CheckoutForm(){
  const { cart, clearCart } = useCart()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [form, setForm] = useState({ name:'', email:'', phone:'' })
  const [error, setError] = useState(null)

  const total = cart.reduce((acc, it) => acc + it.price * it.quantity, 0)

  function handleChange(e){
    setForm(prev => ({...prev, [e.target.name]: e.target.value}))
  }

  async function handleSubmit(e){
    e.preventDefault()
    setError(null)
    if(!form.name || !form.email || !form.phone){
      setError('Completar todos los campos')
      return
    }
    setLoading(true)
    try {
      const order = {
        buyer: form,
        items: cart.map(i => ({ id:i.id, name:i.name, price:i.price, quantity:i.quantity })),
        total,
        createdAt: new Date().toISOString()
      }
      const id = await createOrder(order, cart)
      setOrderId(id)
      clearCart()
    } catch(err){
      console.error(err)
      setError('Error al generar la orden. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  if(orderId) return (
    <div>
      <h2>Compra confirmada</h2>
      <p>Gracias por tu compra. Tu ID de orden es: <strong>{orderId}</strong></p>
      <button className="btn" onClick={() => navigate('/')}>Seguir comprando</button>
    </div>
  )

  return (
    <div>
      <h2>Checkout</h2>
      <div style={{marginBottom:12}}>Total a pagar: <strong>${total}</strong></div>
      <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:8,maxWidth:480}}>
        <input name="name" placeholder="Nombre y apellido" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="phone" placeholder="Teléfono" value={form.phone} onChange={handleChange} />
        {error && <div style={{color:'red'}}>{error}</div>}
        <button className="btn" type="submit" disabled={loading}>{loading ? 'Generando orden...' : 'Confirmar compra'}</button>
      </form>
    </div>
  )
}