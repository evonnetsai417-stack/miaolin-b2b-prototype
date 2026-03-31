import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { Search, ShoppingCart, Heart, Package, Home, Menu, X, User, Bell } from 'lucide-react'
import { currentUser, categories } from '../data/mockData'

export default function Layout({ children }) {
  const { cartCount, searchQuery, setSearchQuery } = useStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const navItems = [
    { path: '/', label: '首頁', icon: Home },
    { path: '/products', label: '商品目錄', icon: Package },
    { path: '/orders', label: '訂單管理', icon: Package },
    { path: '/favorites', label: '收藏清單', icon: Heart },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f7f4]">
      {/* Top announcement bar */}
      <div className="bg-primary text-white text-center text-sm py-1.5 px-4">
        <span className="inline-flex items-center gap-2">
          <Bell size={14} />
          春季烘焙季：法國進口奶油、巧克力 9 折優惠中！至 4/30 止
        </span>
      </div>

      {/* Header */}
      <header className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          {/* Top header row */}
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">苗</span>
              </div>
              <div className="hidden sm:block">
                <div className="font-bold text-primary text-lg leading-tight">苗林行</div>
                <div className="text-xs text-gray-500 leading-tight">B2B 採購平台</div>
              </div>
            </Link>

            {/* Search bar - desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-6">
              <div className="flex w-full">
                <input
                  type="text"
                  placeholder="搜尋商品名稱、品牌、品號..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-2.5 border border-r-0 border-gray-300 rounded-l-lg focus:outline-none focus:border-primary text-sm"
                />
                <button type="submit" className="px-5 bg-primary text-white rounded-r-lg hover:bg-primary-light transition-colors">
                  <Search size={18} />
                </button>
              </div>
            </form>

            {/* Right actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <Link to="/favorites" className="relative p-2 text-gray-600 hover:text-primary transition-colors" title="收藏清單">
                <Heart size={22} />
              </Link>
              <Link to="/cart" className="relative p-2 text-gray-600 hover:text-primary transition-colors" title="購物車">
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-danger text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>
              <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-gray-200">
                <div className="w-8 h-8 bg-accent-light rounded-full flex items-center justify-center">
                  <User size={16} className="text-primary-dark" />
                </div>
                <div className="text-sm">
                  <div className="font-medium text-gray-900 leading-tight">{currentUser.name}</div>
                  <div className="text-xs text-gray-500 leading-tight">{currentUser.contactName}</div>
                </div>
              </div>
              <button
                className="md:hidden p-2 text-gray-600"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Search bar - mobile */}
          <form onSubmit={handleSearch} className="md:hidden pb-3">
            <div className="flex">
              <input
                type="text"
                placeholder="搜尋商品名稱、品牌..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-3 py-2 border border-r-0 border-gray-300 rounded-l-lg focus:outline-none focus:border-primary text-sm"
              />
              <button type="submit" className="px-4 bg-primary text-white rounded-r-lg">
                <Search size={16} />
              </button>
            </div>
          </form>

          {/* Desktop nav — 單純導覽，分類在商品目錄頁內處理 */}
          <nav className="hidden md:flex items-center gap-1 border-t border-gray-100 -mx-4 px-4">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 ${
                  isActive(item.path)
                    ? 'text-primary border-primary'
                    : 'text-gray-600 border-transparent hover:text-primary hover:border-primary/30'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-xl overflow-y-auto">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-accent-light rounded-full flex items-center justify-center">
                  <User size={14} className="text-primary-dark" />
                </div>
                <div>
                  <div className="font-medium text-sm">{currentUser.name}</div>
                  <div className="text-xs text-gray-500">{currentUser.contactName}</div>
                </div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1"><X size={20} /></button>
            </div>
            <nav className="py-2">
              {navItems.map(item => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 text-sm ${
                      isActive(item.path) ? 'text-primary bg-warm font-medium' : 'text-gray-700'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                )
              })}
              <Link to="/cart" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700"
                onClick={() => setMobileMenuOpen(false)}>
                <ShoppingCart size={18} />
                購物車 {cartCount > 0 && <span className="bg-danger text-white text-xs rounded-full px-2 py-0.5">{cartCount}</span>}
              </Link>
            </nav>
            <div className="border-t border-gray-100 py-2">
              <div className="px-4 py-2 text-xs font-semibold text-gray-400">商品分類</div>
              {categories.map(cat => (
                <div key={cat.id}>
                  <div className="px-4 py-1.5 text-xs text-gray-400">{cat.icon} {cat.name}</div>
                  {cat.children.map(sub => (
                    <Link key={sub.id} to={`/products?category=${sub.id}`}
                      className="block px-8 py-2 text-sm text-gray-600"
                      onClick={() => setMobileMenuOpen(false)}>
                      {sub.name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary-dark text-white/70 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <div className="font-semibold text-white mb-2">苗林行股份有限公司</div>
              <div>專業烘焙食材供應商</div>
              <div className="mt-1">統編：82893648</div>
            </div>
            <div>
              <div className="font-semibold text-white mb-2">聯絡方式</div>
              <div>您的專屬業務：{currentUser.salesRep}</div>
              <div>LINE：{currentUser.salesRepLine}</div>
            </div>
            <div>
              <div className="font-semibold text-white mb-2">需要協助？</div>
              <button className="mt-1 px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-white text-sm">
                聯繫客服
              </button>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-white/10 text-xs text-center text-white/40">
            Prototype Demo - 苗林 B2B 採購前台
          </div>
        </div>
      </footer>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
        <div className="flex items-center justify-around py-1">
          {[
            { path: '/', label: '首頁', icon: Home },
            { path: '/products', label: '商品', icon: Package },
            { path: '/cart', label: '購物車', icon: ShoppingCart, badge: cartCount },
            { path: '/orders', label: '訂單', icon: Package },
            { path: '/favorites', label: '收藏', icon: Heart },
          ].map(item => {
            const Icon = item.icon
            return (
              <Link key={item.path} to={item.path}
                className={`flex flex-col items-center py-1 px-2 relative ${
                  isActive(item.path) ? 'text-primary' : 'text-gray-400'
                }`}
              >
                <div className="relative">
                  <Icon size={20} />
                  {item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 bg-danger text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                      {item.badge > 9 ? '9+' : item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] mt-0.5">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
