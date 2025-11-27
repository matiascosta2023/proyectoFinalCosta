import React from 'react'

export default function CartItem({ item, onRemove }) {
  return (
    <div style={{display:'flex',alignItems:'center',gap:12, borderBottom:'1px solid #ddd', padding:'8px 0'}}>
      <img src={item.image || ''} alt={item.name} style={{width:64,height:64,objectFit:'cover'}} />
      <div style={{flex:1}}>
        <div style={{fontWeight:700}}>{item.name}</div>
        <div>Cantidad: {item.quantity}</div>
        <div>Precio unitario: ${item.price}</div>
        <div>Subtotal: ${item.price * item.quantity}</div>
      </div>
      <div>
        <button onClick={() => onRemove(item.id)} className="btn">Eliminar</button>
      </div>
    </div>
  )
}