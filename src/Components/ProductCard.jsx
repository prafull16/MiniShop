
import './ProductCard.css'

const ProductCard = (props) => {
  return (
    <div className="product-card">
      <h3>{props.name}</h3>
      <p>Price: ₹{props.price}</p>

      <button onClick={props.addToCart}>
  Add to Cart
</button>
    </div>
  )
}

export default ProductCard
