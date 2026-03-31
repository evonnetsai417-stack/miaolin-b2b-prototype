import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { Heart, ShoppingCart, Plus, Minus, Package, Bell, BellRing } from 'lucide-react'
import { useState } from 'react'
import { tempZones, stockStatusConfig } from '../data/mockData'

export default function ProductCard({ product, compact = false }) {
  const { addToCart, favorites, toggleFavorite } = useStore()
  const [qty, setQty] = useState(product.moq || 1)
  const [added, setAdded] = useState(false)
  const [notified, setNotified] = useState(false)
  const isFav = favorites.includes(product.id)
  const stockInfo = stockStatusConfig[product.stockStatus]
  const tempInfo = tempZones[product.tempZone]
  const discount = Math.round((1 - product.contractPrice / product.listPrice) * 100)
  const outOfStock = product.stockStatus === 'out_of_stock'

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (outOfStock) return
    addToCart(product.id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  if (compact) {
    return (
      <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-warm-dark hover:border-primary/30 transition-colors">
        <div className="w-12 h-12 bg-warm rounded-lg flex items-center justify-center shrink-0">
          <Package size={22} className="text-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-gray-900 truncate">{product.name}</div>
          <div className="text-xs text-gray-500">{product.spec}</div>
          <div className="text-sm font-bold text-primary mt-0.5">${product.contractPrice.toLocaleString()}</div>
        </div>
        <button onClick={handleAdd}
          disabled={outOfStock}
          className={`shrink-0 w-9 h-9 flex items-center justify-center rounded-lg transition-all ${
            added ? 'bg-success text-white' :
            outOfStock ? 'bg-gray-100 text-gray-400 cursor-not-allowed' :
            'bg-primary/10 text-primary hover:bg-primary hover:text-white'
          }`}>
          {added ? '✓' : <Plus size={18} />}
        </button>
      </div>
    )
  }

  return (
    <Link to={`/products/${product.id}`}
      className="group bg-white rounded-xl border border-warm-dark hover:border-primary/30 hover:shadow-lg transition-all overflow-hidden flex flex-col">

      {/* Image */}
      <div className="relative aspect-square bg-warm flex items-center justify-center">
        <Package size={48} className="text-accent/60 group-hover:scale-110 transition-transform" />
        {/* Tags top-left */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.tags.map(tag => (
            <span key={tag} className="text-[10px] px-2 py-0.5 bg-primary text-white rounded-full whitespace-nowrap">{tag}</span>
          ))}
          {discount > 0 && (
            <span className="text-[10px] px-2 py-0.5 bg-danger text-white rounded-full">-{discount}%</span>
          )}
        </div>
        {/* Temp zone badge top-right */}
        <span className={`absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap ${tempInfo.color}`}>
          {tempInfo.icon} {tempInfo.label}
        </span>
        {/* Favorite bottom-right */}
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(product.id) }}
          className="absolute bottom-2 right-2 p-1.5 bg-white/90 rounded-full shadow-sm hover:bg-white transition-colors"
        >
          <Heart size={16} className={isFav ? 'fill-danger text-danger' : 'text-gray-400'} />
        </button>
      </div>

      {/* Info */}
      <div className="flex-1 p-3 flex flex-col">
        <div className="text-xs text-gray-400 mb-0.5">{product.brand}</div>
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1 flex-1 leading-snug">{product.name}</h3>
        <div className="text-xs text-gray-500 mb-1.5">{product.spec}</div>

        {/* Stock */}
        <div className={`text-xs mb-2 ${stockInfo.color}`}>
          {outOfStock ? '● 暫時缺貨' :
           product.stockStatus === 'low_stock' ? '● 庫存緊張' :
           '● 有貨'}
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mb-3 flex-wrap">
          <span className="text-lg font-bold text-primary leading-none">${product.contractPrice.toLocaleString()}</span>
          {product.contractPrice < product.listPrice && (
            <span className="text-xs text-gray-400 line-through">${product.listPrice.toLocaleString()}</span>
          )}
          <span className="text-xs text-gray-400">/{product.unit}</span>
        </div>

        {/* Add to cart — 垂直堆疊避免手機換行斷字 */}
        <div className="flex flex-col gap-2" onClick={e => e.preventDefault()}>
          {!outOfStock && (
            /* Qty stepper — full width，缺貨時隱藏 */
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={(e) => { e.stopPropagation(); setQty(Math.max(product.moq || 1, qty - 1)) }}
                className="flex-none px-3 py-2 text-gray-500 hover:bg-gray-50 active:bg-gray-100">
                <Minus size={14} />
              </button>
              <span className="flex-1 py-2 text-sm font-medium text-center">{qty}</span>
              <button
                onClick={(e) => { e.stopPropagation(); setQty(qty + 1) }}
                className="flex-none px-3 py-2 text-gray-500 hover:bg-gray-50 active:bg-gray-100">
                <Plus size={14} />
              </button>
            </div>
          )}
          {outOfStock ? (
            /* 到貨通知按鈕 */
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setNotified(true) }}
              className={`w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap border ${
                notified
                  ? 'border-success/40 bg-success/10 text-success cursor-default'
                  : 'border-accent/50 bg-accent/10 text-accent hover:bg-accent/20'
              }`}>
              {notified
                ? <><BellRing size={14} /><span>已訂閱通知 ✓</span></>
                : <><Bell size={14} /><span>到貨通知我</span></>}
            </button>
          ) : (
            /* Add to cart button — full width，不換行 */
            <button
              onClick={handleAdd}
              className={`w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                added ? 'bg-success text-white' : 'bg-primary text-white hover:bg-primary-light active:scale-95'
              }`}>
              {added ? '已加入 ✓' : <><ShoppingCart size={14} /><span>加入購物車</span></>}
            </button>
          )}
        </div>
      </div>
    </Link>
  )
}
