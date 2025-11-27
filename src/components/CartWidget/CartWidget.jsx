import React from "react"
import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext.jsx"

export default function CartWidget() {
  const { totalQuantity } = useCart()

  return (
    <Link to="/cart" className="btn" style={{ position: "relative" }}>
      🛒
      {totalQuantity > 0 && (
        <span
          style={{
            position: "absolute",
            top: -6,
            right: -6,
            background: "red",
            color: "white",
            borderRadius: "50%",
            padding: "2px 6px",
            fontSize: 12
          }}
        >
          {totalQuantity}
        </span>
      )}
    </Link>
  )
}
