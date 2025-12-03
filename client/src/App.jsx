import { useEffect, useMemo, useState } from 'react'

const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cart, setCart] = useState({})
  const [activeCategory, setActiveCategory] = useState('All')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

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

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen text-slate-100">
      <div className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),transparent_55%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.25),transparent_55%)]" />

        <header className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/70 backdrop-blur-xl shadow-[0_10px_40px_rgba(15,23,42,0.7)]">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-pink-500 shadow-lg ring-2 ring-white/20">
                <span className="text-xl font-black tracking-tight text-white drop-shadow">
                  E
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Elevate
                </span>
                <span className="text-base font-semibold text-slate-50">
                  Modern Store
                </span>
              </div>
            </div>

            <div className="hidden items-center gap-10 md:flex">
              <button
                className="relative text-sm font-medium text-slate-300 transition hover:text-white"
                onClick={() => scrollToSection('hero')}
              >
                Home
              </button>
              <button
                className="relative text-sm font-medium text-slate-300 transition hover:text-white"
                onClick={() => scrollToSection('featured')}
              >
                New Arrivals
              </button>
              <button
                className="relative text-sm font-medium text-slate-300 transition hover:text-white"
                onClick={() => scrollToSection('collections')}
              >
                Collections
              </button>
              <button
                className="relative text-sm font-medium text-slate-300 transition hover:text-white"
                onClick={() => scrollToSection('contact')}
              >
                Contact
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative hidden items-center gap-2 rounded-full bg-slate-900/80 px-3 py-1.5 text-sm shadow-lg ring-1 ring-slate-800/80 sm:flex">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/10 text-xs text-blue-300 ring-1 ring-blue-500/40">
                  🛒
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    Cart
                  </span>
                  <span className="text-xs font-semibold text-slate-100">
                    {cartCount} item{cartCount === 1 ? '' : 's'} ·{' '}
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>

              <button
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-200 shadow-md ring-1 ring-slate-800/80 transition hover:border-slate-500 hover:bg-slate-800 md:hidden"
                onClick={() => setMobileMenuOpen((open) => !open)}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? (
                  <span className="text-lg leading-none">✕</span>
                ) : (
                  <span className="flex flex-col gap-[3px]">
                    <span className="block h-[2px] w-[14px] rounded-full bg-slate-200" />
                    <span className="block h-[2px] w-[10px] rounded-full bg-slate-400" />
                    <span className="block h-[2px] w-[14px] rounded-full bg-slate-200" />
                  </span>
                )}
              </button>
            </div>
          </nav>

          {mobileMenuOpen && (
            <div className="border-t border-slate-800/70 bg-slate-950/95 px-4 pb-4 pt-2 shadow-[0_18px_30px_rgba(15,23,42,0.95)] md:hidden">
              <div className="mx-auto flex max-w-6xl flex-col gap-2">
                <button
                  className="rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-200 transition hover:bg-slate-900/90 hover:text-white"
                  onClick={() => {
                    scrollToSection('hero')
                    setMobileMenuOpen(false)
                  }}
                >
                  Home
                </button>
                <button
                  className="rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-200 transition hover:bg-slate-900/90 hover:text-white"
                  onClick={() => {
                    scrollToSection('featured')
                    setMobileMenuOpen(false)
                  }}
                >
                  New Arrivals
                </button>
                <button
                  className="rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-200 transition hover:bg-slate-900/90 hover:text-white"
                  onClick={() => {
                    scrollToSection('collections')
                    setMobileMenuOpen(false)
                  }}
                >
                  Collections
                </button>
                <button
                  className="rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-200 transition hover:bg-slate-900/90 hover:text-white"
                  onClick={() => {
                    scrollToSection('contact')
                    setMobileMenuOpen(false)
                  }}
                >
                  Contact
                </button>
                <div className="mt-2 flex items-center justify-between rounded-2xl border border-slate-800/80 bg-slate-900/90 px-3 py-2 text-xs text-slate-200">
                  <span className="font-medium">
                    Cart · {cartCount} item{cartCount === 1 ? '' : 's'}
                  </span>
                  <span className="font-semibold text-blue-300">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </header>

        <main className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-14">
          <section
            id="hero"
            className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] lg:items-center"
          >
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200 shadow-lg">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[11px] text-white">
                  ✓
                </span>
                Handpicked pieces · Free shipping over $99
              </div>

              <div className="space-y-5">
                <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Discover pieces that
                  <span className="relative mx-3 inline-block">
                    <span className="absolute -inset-1 rounded-full bg-blue-500/30 blur-lg" />
                    <span className="relative bg-gradient-to-r from-blue-300 via-white to-pink-300 bg-clip-text text-transparent">
                      elevate
                    </span>
                  </span>
                  your everyday.
                </h1>
                <p className="max-w-xl text-sm text-slate-300 sm:text-base">
                  Shop a curated edit of tech, fashion, and lifestyle essentials
                  designed to feel premium, look beautiful, and fit seamlessly
                  into your day — from desk to weekend.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-pink-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/10 transition hover:brightness-110"
                  onClick={() => scrollToSection('featured')}
                >
                  Shop the curation
                  <span className="ml-2 text-lg" aria-hidden="true">
                    ↗
                  </span>
                </button>
                <button
                  className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-100 ring-1 ring-white/5 transition hover:border-slate-500 hover:bg-slate-900"
                  onClick={() => scrollToSection('featured')}
                >
                  Explore categories
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-blue-500/40 blur-3xl" />
              <div className="absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-pink-500/35 blur-3xl" />

              <div className="relative space-y-4 rounded-3xl bg-slate-900/80 p-4 shadow-lg ring-1 ring-slate-800/80 backdrop-blur">
                <div className="grid grid-cols-2 gap-3">
                  {products.slice(0, 3).map((product) => (
                    <article
                      key={product.id}
                      className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/80 shadow-sm transition hover:-translate-y-1 hover:border-blue-500/80 hover:shadow-xl"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                        <div className="absolute left-2 top-2 inline-flex items-center rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-200 ring-1 ring-amber-400/60">
                          {product.badge}
                        </div>
                      </div>
                      <div className="space-y-1.5 px-3 pb-3 pt-2">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="line-clamp-1 text-xs font-semibold text-slate-100">
                            {product.name}
                          </h3>
                          <span className="text-xs font-bold text-blue-300">
                            {formatPrice(product.price)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span>{product.category}</span>
                          <span>★ {product.rating}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="featured" className="mt-14 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-50 sm:text-xl">
                  Featured curation
                </h2>
                <p className="text-xs text-slate-400 sm:text-sm">
                  Switch categories to see how tech, fashion, and lifestyle
                  pieces come together.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={classNames(
                      'inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition',
                      activeCategory === category
                        ? 'border-blue-400/80 bg-blue-500/20 text-blue-50 shadow-lg'
                        : 'border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-slate-500 hover:text-slate-100'
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {loading && (
              <div className="flex items-center justify-center rounded-2xl border border-dashed border-slate-700/80 bg-slate-900/40 py-10 text-sm text-slate-300">
                Loading beautiful pieces for you…
              </div>
            )}

            {error && !loading && (
              <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                {error}
              </div>
            )}

            {!loading && !error && (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/80 shadow-lg ring-1 ring-white/5 transition hover:-translate-y-1 hover:border-blue-500/80"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                      <div className="absolute right-3 top-3 flex flex-col items-end gap-2">
                        <span className="inline-flex items-center rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200 ring-1 ring-amber-400/60">
                          {product.badge}
                        </span>
                        <span className="inline-flex items-center rounded-full bg-black/45 px-2 py-1 text-[11px] font-medium text-slate-100">
                          ★ {product.rating} rated
                        </span>
                      </div>
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="absolute inset-x-3 bottom-3 inline-flex items-center justify-center rounded-full bg-slate-950/85 px-3 py-1.5 text-[11px] font-medium text-slate-100 opacity-0 ring-1 ring-slate-700/80 transition group-hover:opacity-100"
                      >
                        Quick view
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-3">
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                          {product.category}
                        </p>
                        <h3 className="line-clamp-2 text-sm font-semibold text-slate-50">
                          {product.name}
                        </h3>
                        <p className="line-clamp-2 text-xs text-slate-400">
                          {product.description}
                        </p>
                      </div>

                      <div className="mt-3 flex items-end justify-between gap-2">
                        <div className="space-y-0.5">
                          <p className="text-lg font-semibold text-blue-300">
                            {formatPrice(product.price)}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Free delivery over $99 · Easy returns
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-500 to-pink-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg ring-1 ring-white/5 transition hover:brightness-110"
                          >
                            Add to cart
                          </button>
                          {cart[product.id] && (
                            <div className="flex items-center gap-2 rounded-full bg-slate-900/90 px-2.5 py-1 text-[11px] text-slate-200 ring-1 ring-slate-700/80">
                              <button
                                onClick={() => handleRemoveFromCart(product.id)}
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-200 hover:bg-slate-700"
                              >
                                −
                              </button>
                              <span className="min-w-[1.5rem] text-center">
                                {cart[product.id]}
                              </span>
                              <button
                                onClick={() => handleAddToCart(product)}
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-200 hover:bg-slate-700"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {cartItems.length > 0 && (
            <section className="mt-10 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4 shadow-lg ring-1 ring-white/5 sm:p-5 lg:flex lg:items-center lg:justify-between">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Your elevated cart
                </p>
                <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                  {cartCount} curated item{cartCount === 1 ? '' : 's'} ·{' '}
                  <span className="text-blue-300">{formatPrice(cartTotal)}</span>
                </h2>
                <p className="text-xs text-slate-400">
                  Perfectly paired pieces that look and feel good together.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 lg:mt-0">
                <div className="flex -space-x-3">
                  {cartItems.slice(0, 4).map((item) => (
                    <img
                      key={item.id}
                      src={item.image}
                      alt={item.name}
                      className="h-8 w-8 rounded-full border border-slate-900 object-cover"
                    />
                  ))}
                </div>
                <button
                  className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg ring-1 ring-emerald-300/80 transition hover:bg-emerald-400"
                  onClick={() => setCheckoutOpen(true)}
                >
                  Checkout preview
                  <span className="ml-2 text-sm" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </section>
          )}

          {/* Collections strip */}
          <section id="collections" className="mt-14 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-50 sm:text-xl">
                  Shop by collection
                </h2>
                <p className="text-xs text-slate-400 sm:text-sm">
                  Build a look in seconds with pieces that are designed to work together.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-4 shadow-lg">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),transparent_55%)] opacity-60 transition group-hover:opacity-90" />
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-300">
                      Desk to day-off
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-slate-50">
                      Everyday essentials
                    </h3>
                    <p className="mt-1 text-xs text-slate-200/80">
                      Mix tech and lifestyle staples that feel elevated but effortless.
                    </p>
                  </div>
                  <button
                    className="mt-4 inline-flex items-center text-xs font-semibold text-blue-100"
                    onClick={() => scrollToSection('featured')}
                  >
                    Explore edit
                    <span className="ml-1 text-sm" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-emerald-500/20 via-slate-950 to-slate-900 p-4 shadow-lg">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(16,185,129,0.25),transparent_55%)] opacity-70 transition group-hover:opacity-95" />
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200">
                      Slow evenings
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-slate-50">
                      Home & comfort
                    </h3>
                    <p className="mt-1 text-xs text-slate-100/85">
                      Pieces that make your space feel like a boutique hotel lobby.
                    </p>
                  </div>
                  <button
                    className="mt-4 inline-flex items-center text-xs font-semibold text-emerald-50"
                    onClick={() => scrollToSection('collections')}
                  >
                    Style your space
                    <span className="ml-1 text-sm" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-pink-500/15 via-slate-950 to-slate-900 p-4 shadow-lg">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.25),transparent_55%)] opacity-70 transition group-hover:opacity-95" />
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pink-200">
                      Weekend escapes
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-slate-50">
                      Travel-ready picks
                    </h3>
                    <p className="mt-1 text-xs text-slate-100/85">
                      Lightweight, packable pieces built for spontaneous trips.
                    </p>
                  </div>
                  <button
                    className="mt-4 inline-flex items-center text-xs font-semibold text-pink-50"
                    onClick={() => scrollToSection('featured')}
                  >
                    Pack the edit
                    <span className="ml-1 text-sm" aria-hidden="true">
                      ✈
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Why shop with us */}
          <section className="mt-16 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-50 sm:text-xl">
                  Why people choose Elevate
                </h2>
                <p className="text-xs text-slate-400 sm:text-sm">
                  Thoughtful details, transparent quality, and an experience that feels
                  human.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-800/80 bg-slate-950/90 p-4 shadow-lg">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/40">
                  ✨
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-50">
                  Curated, not crowded
                </h3>
                <p className="mt-1.5 text-xs text-slate-400">
                  We&apos;d rather show you ten perfect options than a thousand so-so
                  ones.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800/80 bg-slate-950/90 p-4 shadow-lg">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/40">
                  🚚
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-50">
                  Fast, mindful shipping
                </h3>
                <p className="mt-1.5 text-xs text-slate-400">
                  Dispatch in 24 hours with carbon offset on every order we ship.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800/80 bg-slate-950/90 p-4 shadow-lg">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10 text-amber-300 ring-1 ring-amber-400/40">
                  💬
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-50">
                  Real support, real people
                </h3>
                <p className="mt-1.5 text-xs text-slate-400">
                  Chat with stylists and product experts who actually use these pieces.
                </p>
              </div>
            </div>
          </section>

          {/* Testimonials + newsletter */}
          <section
            id="contact"
            className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
          >
            <div className="space-y-4 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 shadow-lg">
              <div className="flex items-center justify-between gap-2">
      <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Voices from the community
                  </p>
                  <h2 className="mt-1 text-sm font-semibold text-slate-50 sm:text-base">
                    People who upgraded their everyday
                  </h2>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-slate-900/90 px-2 py-1 text-[11px] text-emerald-200 ring-1 ring-emerald-400/40">
                  <span className="text-xs">4.8</span>
                  <span>★</span>
                  <span className="text-slate-400">avg. rating</span>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-950/90 p-3">
                  <p className="text-xs text-slate-200">
                    “The curation feels like a friend with really good taste sent me
                    links. Everything I ordered just works together.”
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-semibold text-slate-200">Aanya · Mumbai</span>
                    <span>3 orders · Tech & home</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-950/90 p-3">
                  <p className="text-xs text-slate-200">
                    “Checkout was smooth, delivery was fast, and the unboxing actually
                    felt special. The headphones are now my daily go-to.”
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-semibold text-slate-200">
                      Daniel · Bengaluru
                    </span>
                    <span>2 orders · Audio</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Stay in the loop
              </p>
              <h2 className="text-base font-semibold text-slate-50 sm:text-lg">
                Join the drop list
              </h2>
              <p className="text-xs text-slate-300">
                Be the first to know when limited pieces go live. No spam — just beautiful
                things worth opening your inbox for.
              </p>
              <form
                className="mt-2 space-y-3 text-xs"
                onSubmit={(e) => {
                  e.preventDefault()
                  alert('Thanks for subscribing to Elevate!')
                }}
              >
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="h-9 flex-1 rounded-full border border-slate-700/80 bg-slate-950/80 px-3 text-xs text-slate-100 outline-none ring-1 ring-slate-900/90 transition placeholder:text-slate-500 focus:border-blue-400/80 focus:ring-blue-500/40"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-pink-500 px-4 py-2 text-xs font-semibold text-white shadow-lg ring-1 ring-white/10 transition hover:brightness-110"
                  >
                    Get early access
                  </button>
                </div>
                <p className="text-[11px] text-slate-500">
                  By subscribing you agree to receive curated updates. Unsubscribe in one
                  click.
                </p>
              </form>
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-16 border-t border-slate-800/70 pt-6">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-pink-500 text-xs font-black text-white ring-1 ring-white/20">
                  E
                </div>
                <p className="text-xs text-slate-400">
                  Elevate • Modern store for pieces you&apos;ll actually reach for.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
                <button className="hover:text-slate-200">Privacy</button>
                <button className="hover:text-slate-200">Terms</button>
                <span className="hidden h-3 w-px bg-slate-700/80 sm:inline-block" />
                <span>© {new Date().getFullYear()} Elevate Studio</span>
              </div>
      </div>
          </footer>

          {/* Checkout preview drawer */}
          {checkoutOpen && cartItems.length > 0 && (
            <div className="fixed inset-0 z-30 flex justify-end bg-slate-950/70 backdrop-blur-sm">
              <div className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-950/95 shadow-2xl ring-1 ring-white/10">
                <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Checkout preview
                    </p>
                    <h2 className="text-sm font-semibold text-slate-50">
                      {cartCount} item{cartCount === 1 ? '' : 's'} ·{' '}
                      <span className="text-blue-300">{formatPrice(cartTotal)}</span>
                    </h2>
                  </div>
                  <button
                    onClick={() => setCheckoutOpen(false)}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-sm text-slate-200 ring-1 ring-slate-700/80 hover:bg-slate-800"
                  >
                    ✕
                  </button>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
                  <div className="space-y-2">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-3 rounded-2xl border border-slate-800/80 bg-slate-950/90 p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-14 w-14 rounded-xl object-cover"
                        />
                        <div className="flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-xs font-semibold text-slate-50">
                                {item.name}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                {item.category} · {item.badge}
                              </p>
                            </div>
                            <p className="text-xs font-semibold text-slate-100">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-slate-300">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleRemoveFromCart(item.id)}
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-200 hover:bg-slate-700"
                              >
                                −
                              </button>
                              <span>{item.quantity} in bag</span>
                              <button
                                onClick={() => handleAddToCart(item)}
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-200 hover:bg-slate-700"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-slate-500">
                              ★ {item.rating} rating
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 rounded-2xl border border-slate-800/80 bg-slate-950/90 p-3 text-xs text-slate-300">
                    <div className="flex items-center justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold">
                        {formatPrice(cartTotal)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Shipping</span>
                      <span>Free over $99</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Estimated taxes</span>
                      <span>Calculated at checkout</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between border-t border-slate-800/80 pt-2 text-slate-200">
                      <span className="font-semibold">Estimated total</span>
                      <span className="font-semibold">
                        {formatPrice(cartTotal)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-slate-800/80 bg-slate-950/90 p-3 text-xs">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Next steps
                    </p>
                    <p className="text-slate-300">
                      This is a visual preview only — to turn this into a full checkout,
                      connect it to a payment provider like Stripe and your backend orders
                      API.
                    </p>
                    <button
                      onClick={() =>
                        alert('In a real app, this would take you to a secure checkout.')
                      }
                      className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-pink-500 px-4 py-2.5 text-xs font-semibold text-white shadow-lg ring-1 ring-white/10 transition hover:brightness-110"
                    >
                      Continue to secure checkout
                    </button>
                    <button
                      type="button"
                      onClick={() => setCheckoutOpen(false)}
                      className="inline-flex w-full items-center justify-center rounded-full border border-slate-700/80 bg-slate-950/90 px-4 py-2 text-xs font-semibold text-slate-100 ring-1 ring-slate-900/90 transition hover:border-slate-500 hover:bg-slate-900"
                    >
                      Keep browsing
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedProduct && (
            <div className="fixed inset-0 z-20 flex items-center justify-center bg-slate-950/70 px-4 py-10 backdrop-blur">
              <div className="relative max-w-lg flex-1 overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/90 shadow-lg ring-1 ring-white/10">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-sm text-slate-200 ring-1 ring-slate-700/70 hover:bg-black"
                >
                  ✕
        </button>
                <div className="grid gap-4 sm:grid-cols-[1.2fr_1fr]">
                  <div className="relative">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  </div>
                  <div className="space-y-3 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      {selectedProduct.category}
                    </p>
                    <h3 className="text-lg font-semibold text-slate-50">
                      {selectedProduct.name}
                    </h3>
                    <p className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="inline-flex items-center rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-200 ring-1 ring-amber-400/60">
                        {selectedProduct.badge}
                      </span>
                      <span>★ {selectedProduct.rating} rated by modern shoppers</span>
                    </p>
                    <p className="text-xs text-slate-400">
                      {selectedProduct.description}
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <div>
                        <p className="text-xl font-semibold text-blue-300">
                          {formatPrice(selectedProduct.price)}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Ships in 24 hours · Carbon offset included
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          handleAddToCart(selectedProduct)
                          setSelectedProduct(null)
                        }}
                        className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-500 to-pink-500 px-4 py-2 text-xs font-semibold text-white shadow-lg ring-1 ring-white/10 transition hover:brightness-110"
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
