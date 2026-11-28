import ProductCard from './Productcard.jsx'
import './ProductList.css'

const ProductList = () => {

    const products = [

        { name: "Laptop", price: 50000 },
        { name: "Mouse", price: 500 },
        { name: "Keyboard", price: 800 },

    ]

    return (
  <div className="product-list">

    <h2>Our Products</h2>

    <div className="product-grid">
      {products.map((item) => (
        <ProductCard
          key={item.name}
          name={item.name}
          price={item.price}
        />
      ))}
    </div>

  </div>
)
}

export default ProductList