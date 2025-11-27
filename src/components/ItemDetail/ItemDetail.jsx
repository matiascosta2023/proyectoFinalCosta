import React, { useState } from 'react'
import ItemCount from '../ItemCount/ItemCount.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { Link } from 'react-router-dom'

export default function ItemDetail({ producto }) {

  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)   // controla si ya se agregó al carrito

  const handleAdd = (quantity) => {
    addToCart(producto, quantity)
    setAdded(true)   // oculta ItemCount y muestra botón "Ir al carrito"
  }

  return (
    <div className="detail">
      <h2>{producto.title}</h2>
      <p className="small">Categoría: {producto.category}</p>
      <p className="small">Precio: ${producto.price}</p>
      <p style={{ marginTop: 10 }}>{producto.description}</p>

      <div style={{ marginTop: 12 }}>

        {/* Si NO se agregó, muestro el ItemCount */}
        {!added && (
          <ItemCount stock={producto.stock} onAdd={handleAdd} />
        )}

        {/* Si se agregó, muestro botón para ir al carrito */}
        {added && (
          <div>
            <p className="small" style={{ marginBottom: 10 }}>
              ✔ Producto agregado al carrito
            </p>

            <Link to="/cart" className="btn">
              Ir al carrito
            </Link>
          </div>
        )}

      </div>
    </div>
  )
}
