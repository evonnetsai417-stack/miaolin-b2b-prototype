import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import ProductCard from '../components/ProductCard'
import { products, promotions, hotSearches, frequentProducts, currentUser, orderStatusConfig } from '../data/mockData'
import { ArrowRight, Clock, TrendingUp, Repeat, Star, Megaphone, AlertTriangle, Tag } from 'lucide-react'

const announcements = [
  { type: 'new', icon: Star, text: '新品上市：法芙娜 Inspiration 系列已到貨', date: '03/28' },
  { type: 'price', icon: Tag, text: '4月份安佳奶油合約價格調整通知', date: '03/27' },
  { type: 'stock', icon: AlertTriangle, text: '大東可可粉暫時缺貨，預計 4/10 到貨', date: '03/26' },
]

export default function HomePage() {
  const { orders, reorderFromOrder, setSearchQuery, addToCart } = useStore()
  const navigate = useNavigate()
  const frequentProductsList = frequentProducts.map(id => products.find(p => p.id === id)).filter(Boolean)
  const hotProducts = products.filter(p => p.tags.includes('暢銷') || p.tags.includes('精選'))
  const activePromotions = promotions.filter(p => new Date(p.validUntil) >= new Date())

  return (
    <div className="pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-6 space-y-6 md:space-y-8">

        {/* 歡迎 Banner + 公告 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl p-5 md:p-6 text-white"
            style={{ background: 'linear-gradient(135deg, #3D2B1F 0%, #5A3E2B 100%)' }}>
            <div>
              <h1 className="text-xl md:text-2xl font-bold mb-1">歡迎回來，{currentUser.contactName}</h1>
              <p className="text-white/80 text-sm">{currentUser.name} ・ {currentUser.paymentTerms}</p>
              <p className="text-white/60 text-xs mt-1">
                專屬業務：{currentUser.salesRep} ・ LINE：{currentUser.salesRepLine}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <Link to="/products"
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{ background: 'rgba(196,154,43,0.85)' }}>
                瀏覽商品
              </Link>
              <Link to="/orders"
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors">
                查看訂單
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-warm-dark">
            <div className="flex items-center gap-2 mb-3">
              <Megaphone size={16} className="text-accent" />
              <h3 className="font-semibold text-sm text-primary">專屬通知</h3>
            </div>
            <div className="space-y-2.5">
              {announcements.map((a, i) => {
                const Icon = a.icon
                return (
                  <div key={i} className="flex items-start gap-2.5">
                    <Icon size={14} className={`mt-0.5 shrink-0 ${
                      a.type === 'new' ? 'text-success' :
                      a.type === 'price' ? 'text-accent' : 'text-stock-low'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-gray-700 text-xs leading-relaxed">{a.text}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">{a.date}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* 熱門搜尋 */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-gray-400 flex items-center gap-1 shrink-0">
            <TrendingUp size={12} />熱門搜尋：
          </span>
          {hotSearches.map(term => (
            <button key={term}
              onClick={() => { setSearchQuery(term); navigate(`/products?q=${encodeURIComponent(term)}`) }}
              className="px-3 py-1 bg-white border border-warm-dark rounded-full text-xs text-gray-600 hover:border-primary hover:text-primary transition-colors whitespace-nowrap">
              {term}
            </button>
          ))}
        </div>

        {/* ── 最近訂單（B2B 最高頻行為，移到最上面） ── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-primary flex items-center gap-2">
              <Clock size={18} className="text-accent" />
              最近訂單
            </h2>
            <Link to="/orders" className="text-sm text-primary/70 hover:text-primary font-medium flex items-center gap-1">
              查看全部 <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-3">
            {orders.slice(0, 3).map(order => {
              const statusCfg = orderStatusConfig[order.status]
              return (
                <div key={order.id}
                  className="bg-white rounded-xl p-4 border border-warm-dark hover:border-primary/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono font-medium text-gray-700">{order.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${statusCfg.color}`}>
                        {statusCfg.label}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400 shrink-0 ml-2">{order.date}</span>
                  </div>
                  <div className="text-xs text-gray-500 mb-3 line-clamp-1">
                    {order.items.map(item => `${item.name} ×${item.qty}`).join('、')}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary text-base">${order.total.toLocaleString()}</span>
                    <button
                      onClick={() => { reorderFromOrder(order); navigate('/cart') }}
                      className="text-sm px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-colors"
                      style={{ background: 'rgba(196,154,43,0.12)', color: '#3D2B1F' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#C49A2B'}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(196,154,43,0.12)'; e.currentTarget.style.color = '#3D2B1F' }}>
                      <Repeat size={13} /> 再訂一次
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* ── 快速補貨 ── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-primary flex items-center gap-2">
              <Repeat size={18} className="text-accent" />
              快速補貨
            </h2>
            <button
              onClick={() => {
                frequentProductsList.forEach(p => { if (p.stockStatus !== 'out_of_stock') addToCart(p.id, 1) })
                navigate('/cart')
              }}
              className="text-sm text-primary/70 hover:text-primary font-medium flex items-center gap-1">
              全部加入購物車 <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {frequentProductsList.slice(0, 6).map(product => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        </section>

        {/* ── 限時優惠（沒資料就不顯示） ── */}
        {activePromotions.length > 0 && (
          <section>
            <h2 className="text-base font-bold text-primary mb-3 flex items-center gap-2">
              <Tag size={18} className="text-danger" />
              限時優惠
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activePromotions.map(promo => (
                <div key={promo.id}
                  className="rounded-xl p-5 border"
                  style={{ background: 'linear-gradient(to right, #F5EFE6, #FFFFFF)', borderColor: '#E8DDD0' }}>
                  <span className="inline-block px-2 py-0.5 bg-danger text-white text-xs rounded-full mb-2 font-medium">
                    {promo.badge}
                  </span>
                  <h3 className="font-bold text-primary mb-1">{promo.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{promo.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">有效期至 {promo.validUntil}</span>
                    <Link to="/products"
                      className="text-sm font-medium flex items-center gap-1 text-accent hover:text-primary transition-colors">
                      查看商品 <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── 熱門商品（改為橫滑單行，不佔太多版面） ── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-primary flex items-center gap-2">
              <TrendingUp size={18} className="text-accent" />
              熱門商品
            </h2>
            <Link to="/products"
              className="text-sm text-primary/70 hover:text-primary font-medium flex items-center gap-1 shrink-0">
              查看全部 <ArrowRight size={14} />
            </Link>
          </div>
          {/* 橫向滑動，卡片固定寬度 */}
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            {hotProducts.map(product => (
              <div key={product.id} className="w-44 shrink-0 snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
