
import { useCart } from '../Context/CartContext'
import './Cart.css'

const Cart = () => {

  const { cart, removeFromCart, updateQuantity } = useCart()

  const totalPrice = cart.reduce((total, item) => {
    return total + (item.price * item.quantity)
  }, 0)

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty!</h3>
          <p>Add some products to get started.</p>
        </div>
      ) : (
        <>
          {cart.map((item, index) => (
            <div className="cart-item" key={item.id}>
              <h3>{item.name}</h3>
              <p>Price: ${item.price}</p>

              <button onClick={() => updateQuantity(index, -1)}>
                −
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => updateQuantity(index, 1)}>
                +
              </button>

              <p>Subtotal: ${item.price * item.quantity}</p>

              <button onClick={() => removeFromCart(index)}>
                Remove
              </button>
            </div>
          ))}

          <h3 className="cart-total">Total: ${totalPrice.toFixed(2)}</h3>
        </>
      )}
    </div>
  )
}

export default Cart
