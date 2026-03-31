import { useStore } from '../store/useStore'
import ProductCard from '../components/ProductCard'
import { products } from '../data/mockData'
import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FavoritesPage() {
  const { favorites } = useStore()
  const favProducts = favorites.map(id => products.find(p => p.id === id)).filter(Boolean)

  return (
    <div className="pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
        <h1 className="text-xl font-bold text-gray-900 mb-1">我的收藏</h1>
        <p className="text-sm text-gray-500 mb-4">共 {favProducts.length} 件收藏商品</p>

        {favProducts.length === 0 ? (
          <div className="text-center py-16">
            <Heart size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 mb-4">還沒有收藏商品</p>
            <Link to="/products" className="px-6 py-3 bg-primary text-white rounded-xl inline-block hover:bg-primary-light">
              瀏覽商品
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {favProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
