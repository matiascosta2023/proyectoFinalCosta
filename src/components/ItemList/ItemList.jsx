import React from 'react'
import Item from '../Item/Item.jsx'
export default function ItemList({items}){return <div className="catalog">{items.map(i=><Item key={i.id} item={i} />)}</div>}
