import { Link } from "react-router-dom";
import CartWidget from "../CartWidget/CartWidget";

const categories = [
  { id: "remeras", name: "Remeras" },
  { id: "pantalones", name: "Pantalones" },
  { id: "buzos", name: "Buzos" }
];

export default function NavBar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">Mi Tienda</Link>

      <ul className="nav-menu">
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link to={`/category/${cat.id}`}>{cat.name}</Link>
          </li>
        ))}
      </ul>

      <CartWidget />
    </nav>
  );
}
