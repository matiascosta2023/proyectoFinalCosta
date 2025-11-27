import React from 'react'
import { Link } from 'react-router-dom'
export default function Item({item}){
  return (
    <article className="card">
      <h3>{item.title}</h3>
      <p className="small">{item.category}</p>
      <p className="small">${item.price}</p>
      <Link to={`/item/${item.id}`} className="btn">Ver detalle</Link>
    </article>
  )
}
