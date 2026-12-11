
import { useEffect, useState } from 'react'
import ProductCard from './Productcard'
import './ProductList.css'
import { useCart } from '../Context/CartContext'

const ProductList = () => {

  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { addToCart } = useCart()

  useEffect(() => {

    const fetchProducts = async () => {
      try {
        const response = await fetch(
          'https://fakestoreapi.com/products'
        )

        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()

        const formattedProducts = data.map(item => ({
          id: item.id,
          name: item.title,
          price: item.price
        }))

        setProducts(formattedProducts)

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()

  }, [])

  const filteredProducts = products.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return <h2>Loading products...</h2>
  }

  if (error) {
    return <h2>{error}</h2>
  }

  return (
    <div className="product-list">
      <h2>Our Products</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <h3>No products found!</h3>
        ) : (
          filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              name={item.name}
              price={item.price}
              addToCart={() => addToCart(item)}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default ProductList
