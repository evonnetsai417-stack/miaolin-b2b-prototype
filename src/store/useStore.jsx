import { useState, createContext, useContext, useCallback } from 'react'
import { products, defaultFavorites, recentOrders } from '../data/mockData'

const StoreContext = createContext()

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([])
  const [favorites, setFavorites] = useState(defaultFavorites)
  const [orders, setOrders] = useState(recentOrders)
  const [searchQuery, setSearchQuery] = useState('')

  const addToCart = useCallback((productId, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId)
      if (existing) {
        return prev.map(item =>
          item.productId === productId
            ? { ...item, qty: item.qty + qty }
            : item
        )
      }
      const product = products.find(p => p.id === productId)
      return [...prev, { productId, qty, name: product.name, price: product.contractPrice, tempZone: product.tempZone, spec: product.spec, unit: product.unit }]
    })
  }, [])

  const updateCartQty = useCallback((productId, qty) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(item => item.productId !== productId))
    } else {
      setCart(prev => prev.map(item =>
        item.productId === productId ? { ...item, qty } : item
      ))
    }
  }, [])

  const removeFromCart = useCallback((productId) => {
    setCart(prev => prev.filter(item => item.productId !== productId))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleFavorite = useCallback((productId) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }, [])

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  // 運費計算（常溫 3000 / 低溫 5000 / 混溫 8000 免運）
  const getShippingFee = useCallback(() => {
    if (cart.length === 0) return { fee: 0, freeShippingThreshold: 0, tempTypes: [] }
    const tempTypes = [...new Set(cart.map(item => item.tempZone))]
    const hasRoom = tempTypes.includes('room')
    const hasCold = tempTypes.includes('cold') || tempTypes.includes('frozen')

    let threshold
    if (hasRoom && hasCold) {
      threshold = 8000
    } else if (hasCold) {
      threshold = 5000
    } else {
      threshold = 3000
    }

    const fee = cartTotal >= threshold ? 0 : (hasCold ? 350 : 150)
    return { fee, freeShippingThreshold: threshold, tempTypes }
  }, [cart, cartTotal])

  const reorderFromOrder = useCallback((order) => {
    order.items.forEach(item => {
      const product = products.find(p => p.id === item.productId)
      if (product && product.stockStatus !== 'out_of_stock') {
        addToCart(item.productId, item.qty)
      }
    })
  }, [addToCart])

  const placeOrder = useCallback(() => {
    const { fee } = getShippingFee()
    const newOrder = {
      id: `ORD-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(orders.length + 1).padStart(3, '0')}`,
      date: new Date().toISOString().slice(0, 10),
      status: 'pending',
      statusLabel: '待確認',
      total: cartTotal + fee,
      items: cart.map(item => ({
        productId: item.productId,
        name: item.name,
        qty: item.qty,
        price: item.price,
      })),
    }
    setOrders(prev => [newOrder, ...prev])
    clearCart()
    return newOrder
  }, [cart, cartTotal, getShippingFee, orders.length, clearCart])

  return (
    <StoreContext.Provider value={{
      cart, addToCart, updateCartQty, removeFromCart, clearCart,
      favorites, toggleFavorite,
      orders, reorderFromOrder, placeOrder,
      searchQuery, setSearchQuery,
      cartTotal, cartCount, getShippingFee,
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => useContext(StoreContext)
