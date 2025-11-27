import React, { useState } from 'react'

export default function ItemCount({ stock, onAdd }) {
  const [count, setCount] = useState(1)

  const inc = () => setCount(c => Math.min(stock, c + 1))
  const dec = () => setCount(c => Math.max(1, c - 1))

  const handleAdd = () => {
    if (stock > 0 && onAdd) {
      onAdd(count)
    }
  }

  return (
    <div>
      <div className="counter">
        <button className="btn" onClick={dec}>-</button>
        <div>{count}</div>
        <button className="btn" onClick={inc}>+</button>
      </div>

      <div style={{ marginTop: 10 }}>
        <button
          className="btn"
          onClick={handleAdd}
          disabled={stock <= 0}
        >
          Agregar al carrito
        </button>

        <p className="small">Stock disponible: {stock}</p>
      </div>
    </div>
  )
}
