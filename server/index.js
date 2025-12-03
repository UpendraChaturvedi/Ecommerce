const express = require('express')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

const products = [
  {
    id: 1,
    name: 'Aurora Smart Watch',
    price: 129.99,
    image:
      'https://images.pexels.com/photos/2773942/pexels-photo-2773942.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Wearables',
    rating: 4.8,
    badge: 'Best Seller',
    description:
      'Sleek AMOLED display, 7-day battery life, and advanced health tracking for your everyday lifestyle.',
  },
  {
    id: 2,
    name: 'Luxe Wireless Headphones',
    price: 199.99,
    image:
      'https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Audio',
    rating: 4.9,
    badge: 'Premium',
    description:
      'Immersive noise cancelling with studio-grade sound and ultra-soft memory foam cushions.',
  },
  {
    id: 3,
    name: 'Pulse Running Shoes',
    price: 89.99,
    image:
      'https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Fashion',
    rating: 4.6,
    badge: 'Trending',
    description:
      'Feather-light, breathable upper with responsive cushioning built for all-day comfort.',
  },
  {
    id: 4,
    name: 'Nordic Minimal Chair',
    price: 149.5,
    image:
      'https://images.pexels.com/photos/6964073/pexels-photo-6964073.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Home',
    rating: 4.7,
    badge: 'New',
    description:
      'Curved silhouette with soft upholstery, solid wood legs, and a cozy minimalist vibe.',
  },
  {
    id: 5,
    name: 'Glow Desk Lamp',
    price: 59.99,
    image:
      'https://images.pexels.com/photos/1248583/pexels-photo-1248583.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Home',
    rating: 4.5,
    badge: 'Limited',
    description:
      'Adjustable warm & cool lighting, wireless phone charging, and a space-saving design.',
  },
  {
    id: 6,
    name: 'Skyline Backpack',
    price: 74.99,
    image:
      'https://images.pexels.com/photos/3747464/pexels-photo-3747464.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Travel',
    rating: 4.4,
    badge: 'Popular',
    description:
      'Weather-resistant fabric, padded laptop sleeve, and hidden pocket for your essentials.',
  },
]

app.get('/api/products', (req, res) => {
  res.json(products)
})

app.get('/', (req, res) => {
  res.send('E-commerce API is running')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})


