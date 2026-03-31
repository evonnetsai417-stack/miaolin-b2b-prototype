import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import ProductCard from '../components/ProductCard'
import { products, tempZones, stockStatusConfig } from '../data/mockData'
import { Heart, ShoppingCart, Plus, Minus, ArrowLeft, Package, ChevronRight, Truck, Info, Bell, BellRing } from 'lucide-react'

export default function ProductDetailPage() {
  const { id } = useParams()
  const product = products.find(p => p.id === id)
  const { addToCart, favorites, toggleFavorite } = useStore()
  const [qty, setQty] = useState(product?.moq || 1)
  const [added, setAdded] = useState(false)
  const [notified, setNotified] = useState(false)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-400 text-lg">找不到此商品</p>
        <Link to="/products" className="text-primary mt-4 inline-block">回到商品列表</Link>
      </div>
    )
  }

  const isFav = favorites.includes(product.id)
  const tempInfo = tempZones[product.tempZone]
  const stockInfo = stockStatusConfig[product.stockStatus]
  const discount = Math.round((1 - product.contractPrice / product.listPrice) * 100)

  // 搭配推薦（同分類的其他商品）
  const related = products
    .filter(p => p.id !== product.id && p.category.some(c => product.category.includes(c)))
    .slice(0, 4)

  // 量大優惠模擬
  const volumePricing = [
    { minQty: 1, price: product.contractPrice, label: '合約價' },
    { minQty: 10, price: Math.round(product.contractPrice * 0.97), label: '10+ 件' },
    { minQty: 50, price: Math.round(product.contractPrice * 0.95), label: '50+ 件' },
  ]

  const currentTierPrice = volumePricing.reduce((best, tier) =>
    qty >= tier.minQty ? tier : best
  , volumePricing[0])

  const handleAdd = () => {
    addToCart(product.id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
          <Link to="/products" className="hover:text-primary flex items-center gap-1">
            <ArrowLeft size={14} /> 商品目錄
          </Link>
          <ChevronRight size={14} />
          <span className="text-gray-600">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {/* Image */}
          <div className="bg-white rounded-2xl p-8 flex items-center justify-center aspect-square border border-gray-100">
            <div className="text-center">
              <Package size={96} className="text-accent/40 mx-auto" />
              <p className="text-sm text-gray-400 mt-4">商品圖片</p>
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs px-2 py-0.5 rounded-full ${tempInfo.color}`}>{tempInfo.icon} {tempInfo.label}</span>
              {product.tags.map(tag => (
                <span key={tag} className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">{tag}</span>
              ))}
            </div>
            <p className="text-sm text-gray-400 mb-1">{product.brand} ・ {product.id}</p>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-sm text-gray-600 mb-4">{product.description}</p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-3 text-sm mb-5 bg-warm rounded-xl p-4">
              <div><span className="text-gray-400">規格：</span><span className="font-medium">{product.spec}</span></div>
              <div><span className="text-gray-400">產地：</span><span className="font-medium">{product.origin}</span></div>
              <div><span className="text-gray-400">最低訂購量：</span><span className="font-medium">{product.moq} {product.unit}</span></div>
              <div>
                <span className="text-gray-400">庫存：</span>
                <span className={`font-medium ${stockInfo.color}`}>
                  {product.stockStatus === 'out_of_stock' ? '缺貨' :
                   product.stockStatus === 'low_stock' ? '庫存緊張' :
                   `充足 (${product.stock})`}
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-white rounded-xl border border-gray-100 p-4 mb-4">
              <div className="flex items-end gap-3 mb-3">
                <span className="text-3xl font-bold text-primary">${currentTierPrice.price.toLocaleString()}</span>
                <span className="text-sm text-gray-400">/{product.unit}</span>
                {product.contractPrice < product.listPrice && (
                  <span className="text-sm text-gray-400 line-through">${product.listPrice.toLocaleString()}</span>
                )}
                {discount > 0 && (
                  <span className="text-xs px-2 py-0.5 bg-danger/10 text-danger rounded-full">省 {discount}%</span>
                )}
              </div>
              <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                <Info size={12} /> 此為您的合約專屬價格
              </div>

              {/* Volume pricing */}
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-400 mb-2">量大優惠：</p>
                <div className="flex gap-2">
                  {volumePricing.map(tier => (
                    <div key={tier.minQty}
                      className={`flex-1 text-center p-2 rounded-lg text-xs border ${
                        qty >= tier.minQty
                          ? 'border-primary bg-primary/5 text-primary font-medium'
                          : 'border-gray-100 text-gray-400'
                      }`}>
                      <div className="font-medium">${tier.price.toLocaleString()}</div>
                      <div className="mt-0.5">{tier.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Shipping info */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4 bg-blue-50 rounded-lg p-3">
              <Truck size={16} className="text-blue-500 shrink-0" />
              <span>{product.tempZone === 'room' ? '常溫配送，滿 $3,000 免運' : '低溫配送，滿 $5,000 免運'}</span>
            </div>

            {/* Add to cart — 兩行設計，任何手機尺寸都不換行 */}
            <div className="space-y-3">
              {/* 第一行：數量選擇 + 收藏 */}
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden flex-1">
                  <button onClick={() => setQty(Math.max(product.moq || 1, qty - 1))}
                    className="px-3 py-2.5 text-gray-500 hover:bg-gray-50 shrink-0">
                    <Minus size={16} />
                  </button>
                  <input
                    type="number" value={qty}
                    onChange={(e) => setQty(Math.max(product.moq || 1, parseInt(e.target.value) || 1))}
                    className="flex-1 min-w-0 text-center py-2.5 text-sm font-medium border-x border-gray-200 focus:outline-none" />
                  <button onClick={() => setQty(qty + 1)}
                    className="px-3 py-2.5 text-gray-500 hover:bg-gray-50 shrink-0">
                    <Plus size={16} />
                  </button>
                </div>
                <button onClick={() => toggleFavorite(product.id)}
                  className={`shrink-0 p-3 rounded-xl border transition-colors ${
                    isFav ? 'border-danger/30 bg-danger/5' : 'border-gray-200 hover:border-primary/30'
                  }`}>
                  <Heart size={18} className={isFav ? 'fill-danger text-danger' : 'text-gray-400'} />
                </button>
              </div>
              {/* 第二行：加入購物車 or 到貨通知，全寬 */}
              {product.stockStatus === 'out_of_stock' ? (
                <button
                  onClick={() => setNotified(true)}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all whitespace-nowrap border ${
                    notified
                      ? 'border-success/40 bg-success/10 text-success cursor-default'
                      : 'border-accent/50 bg-accent/10 text-accent hover:bg-accent/20'
                  }`}>
                  {notified
                    ? <><BellRing size={18} /> 已訂閱通知 ✓</>
                    : <><Bell size={18} /> 到貨通知我</>}
                </button>
              ) : (
                <button onClick={handleAdd}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
                    added ? 'bg-success text-white' : 'bg-primary text-white hover:bg-primary-light active:scale-[0.98]'
                  }`}>
                  {added ? '已加入 ✓' : <><ShoppingCart size={18} /> 加入購物車</>}
                </button>
              )}
            </div>

            {/* Subtotal */}
            <div className="mt-3 text-sm text-gray-500">
              小計：<span className="font-bold text-primary text-lg">${(currentTierPrice.price * qty).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold text-gray-900 mb-4">搭配推薦</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
