// src/context/CartContext.js
import { createContext, useContext, useState } from "react"

export const CartContext = createContext([])

export function CartProvider({ children }) {

  const [cart, setCart] = useState([])

  function addToCart(product, quantity) {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id)

      if (exists) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }

      return [...prev, { ...product, quantity }]
    })
  }

  function clearCart() {
    setCart([])
  }

  function removeItem(id) {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart, removeItem, totalQuantity }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
