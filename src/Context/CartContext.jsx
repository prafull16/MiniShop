
import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export const CartProvider = ({ children }) => {

  // 1. Load saved cart when the app starts
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart')

    return savedCart ? JSON.parse(savedCart) : []
  })

  // 2. Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  // 3. Add product to cart
  const addToCart = (product) => {
    const existingProduct = cart.find(
      item => item.name === product.name
    )

    if (existingProduct) {
      setCart(prevCart =>
        prevCart.map(item =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setCart(prevCart => [
        ...prevCart,
        { ...product, quantity: 1 }
      ])
    }
  }

  // 4. Remove product
  const removeFromCart = (indexToRemove) => {
    setCart(prevCart =>
      prevCart.filter((item, index) => index !== indexToRemove)
    )
  }

  // 5. Update quantity
  const updateQuantity = (index, change) => {
    setCart(prevCart =>
      prevCart.map((item, i) =>
        i === index
          ? {
              ...item,
              quantity: item.quantity + change < 1
                ? 1
                : item.quantity + change
            }
          : item
      )
    )
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
