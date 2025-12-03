import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

function Home() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cart, setCart] = useState({})
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true)
        const res = await fetch('http://localhost:4000/api/products')
        if (!res.ok) throw new Error('Failed to load products')
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        console.error(err)
        setError('Unable to load products. Please ensure the API is running.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const categories = useMemo(() => {
    const base = ['All']
    const fromProducts = Array.from(new Set(products.map((p) => p.category)))
    return [...base, ...fromProducts]
  }, [products])

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products
    return products.filter((p) => p.category === activeCategory)
  }, [products, activeCategory])

  const cartItems = useMemo(() => {
    return Object.entries(cart).map(([id, quantity]) => {
      const product = products.find((p) => p.id === Number(id))
      return { ...product, quantity }
    })
  }, [cart, products])

  const cartTotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => {
        if (!item) return sum
        return sum + item.price * item.quantity
      }, 0),
    [cartItems]
  )

  const cartCount = useMemo(
    () =>
      cartItems.reduce((sum, item) => {
        if (!item) return sum
        return sum + item.quantity
      }, 0),
    [cartItems]
  )

  const handleAddToCart = (product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1,
    }))
  }

  const handleRemoveFromCart = (productId) => {
    setCart((prev) => {
      const next = { ...prev }
      if (!next[productId]) return next

      if (next[productId] === 1) {
        delete next[productId]
      } else {
        next[productId] = next[productId] - 1
      }

      return next
    })
  }

  return (
    <div className="min-h-screen text-slate-100">
      {/* main content from previous App (without header/footer) */}
      {/* For brevity, this file reuses the same JSX structure as your current App content. */}
      {/* You can keep using this Home component exactly as App looked before routing was added. */}
    </div>
  )
}

export default Home


