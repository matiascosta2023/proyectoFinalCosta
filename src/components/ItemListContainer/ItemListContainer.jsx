import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import ItemList from '../ItemList/ItemList.jsx'
import { getProducts, getProductsByCategory } from '../../services/products.js'

export default function ItemListContainer(){
  const { category } = useParams()
  const [products,setProducts] = useState([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)

  useEffect(()=>{
    setLoading(true)
    setError(null)
    const prom = category ? getProductsByCategory(category) : getProducts()
    prom.then(res=>setProducts(res))
      .catch(e=>setError(e.message||'Error'))
      .finally(()=>setLoading(false))
  },[category])

  if(loading) return <p className="small">Cargando productos...</p>
  if(error) return <p className="small">Error: {error}</p>

  return (
    <section>
      <h2>{category ? `Catálogo — ${category}` : 'Catálogo General'}</h2>
      <ItemList items={products} />
    </section>
  )
}
