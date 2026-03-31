import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { orderStatusConfig } from '../data/mockData'
import { Repeat, ChevronDown, ChevronUp, Package, FileText } from 'lucide-react'

export default function OrdersPage() {
  const { orders, reorderFromOrder } = useStore()
  const navigate = useNavigate()
  const [expandedOrder, setExpandedOrder] = useState(null)
  const [filterStatus, setFilterStatus] = useState('')

  const filtered = filterStatus
    ? orders.filter(o => o.status === filterStatus)
    : orders

  return (
    <div className="pb-20 md:pb-0">
      <div className="max-w-4xl mx-auto px-4 py-4 md:py-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">訂單管理</h1>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-primary">
            <option value="">全部狀態</option>
            {Object.entries(orderStatusConfig).map(([key, cfg]) => (
              <option key={key} value={key}>{cfg.label}</option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <FileText size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">沒有找到訂單</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(order => {
              const cfg = orderStatusConfig[order.status]
              const isExpanded = expandedOrder === order.id
              return (
                <div key={order.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-primary/20 transition-colors">
                  <button className="w-full p-4 text-left" onClick={() => setExpandedOrder(isExpanded ? null : order.id)}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm font-medium text-gray-900">{order.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${cfg.color}`}>{cfg.label}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-400">{order.date}</span>
                        {isExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm text-gray-500">{order.items.length} 項商品</span>
                      <span className="font-bold text-primary">${order.total.toLocaleString()}</span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-gray-50 px-4 pb-4">
                      <div className="divide-y divide-gray-50 mb-3">
                        {order.items.map(item => (
                          <div key={item.productId} className="flex items-center gap-3 py-3">
                            <div className="w-10 h-10 bg-warm rounded-lg flex items-center justify-center shrink-0">
                              <Package size={18} className="text-accent" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium text-gray-900 truncate">{item.name}</div>
                              <div className="text-xs text-gray-400">${item.price.toLocaleString()} x {item.qty}</div>
                            </div>
                            <div className="text-sm font-medium text-gray-900">
                              ${(item.price * item.qty).toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                        <div className="text-sm text-gray-500">
                          訂單金額：<span className="font-bold text-primary">${order.total.toLocaleString()}</span>
                        </div>
                        <button
                          onClick={() => { reorderFromOrder(order); navigate('/cart') }}
                          className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-light transition-colors">
                          <Repeat size={14} /> 再訂一次
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
