import { Link } from 'react-router-dom'
import { useCart } from '../Context/CartContext'
import './Navbar.css'

const Navbar = () => {

  const { cart } = useCart()

  return (
    <nav className="navbar">
      <h2>MiniShop</h2>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
      </div>
    </nav>
  )
}

export default Navbar