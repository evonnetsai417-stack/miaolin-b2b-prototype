import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { tempZones, currentUser } from '../data/mockData'
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft, Truck, Package, AlertCircle, CheckCircle } from 'lucide-react'

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart, cartTotal, getShippingFee, placeOrder } = useStore()
  const navigate = useNavigate()
  const [step, setStep] = useState('cart') // cart | checkout | done
  const [placedOrder, setPlacedOrder] = useState(null)
  const { fee: shippingFee, freeShippingThreshold, tempTypes } = getShippingFee()
  const grandTotal = cartTotal + shippingFee

  // Group by temp zone
  const groupedByTemp = cart.reduce((groups, item) => {
    const zone = item.tempZone || 'room'
    if (!groups[zone]) groups[zone] = []
    groups[zone].push(item)
    return groups
  }, {})

  const handlePlaceOrder = () => {
    const order = placeOrder()
    setPlacedOrder(order)
    setStep('done')
  }

  if (cart.length === 0 && step !== 'done') {
    return (
      <div className="pb-20 md:pb-0">
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">購物車是空的</h2>
          <p className="text-gray-500 mb-6">快去挑選需要的商品吧！</p>
          <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-light transition-colors">
            瀏覽商品目錄
          </Link>
        </div>
      </div>
    )
  }

  if (step === 'done') {
    return (
      <div className="pb-20 md:pb-0">
        <div className="max-w-lg mx-auto px-4 py-16 text-center">
          <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={48} className="text-success" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">訂單已送出！</h2>
          <p className="text-gray-500 mb-2">訂單編號：<span className="font-mono font-medium text-gray-900">{placedOrder?.id}</span></p>
          <p className="text-sm text-gray-400 mb-6">業助將會確認您的訂單，確認後將進入處理流程</p>
          <div className="flex justify-center gap-3">
            <Link to="/orders" className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-light">
              查看訂單
            </Link>
            <Link to="/products" className="px-6 py-3 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50">
              繼續採購
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-20 md:pb-0">
      <div className="max-w-5xl mx-auto px-4 py-4 md:py-6">
        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-4 mb-6">
          {['購物車', '確認結帳'].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${
                (step === 'cart' && i === 0) || (step === 'checkout' && i <= 1)
                  ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
              }`}>{i + 1}</div>
              <span className={`text-sm ${
                (step === 'cart' && i === 0) || (step === 'checkout' && i <= 1) ? 'text-gray-900 font-medium' : 'text-gray-400'
              }`}>{label}</span>
              {i < 1 && <div className="w-12 h-px bg-gray-200 mx-2" />}
            </div>
          ))}
        </div>

        {step === 'cart' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              {Object.entries(groupedByTemp).map(([zone, items]) => {
                const tempInfo = tempZones[zone]
                return (
                  <div key={zone} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                    <div className={`px-4 py-2 text-sm font-medium flex items-center gap-2 ${tempInfo.color}`}>
                      {tempInfo.icon} {tempInfo.label}配送
                    </div>
                    <div className="divide-y divide-gray-50">
                      {items.map(item => (
                        <div key={item.productId} className="p-4">
                          {/* 上排：圖片 + 商品資訊 + 刪除 */}
                          <div className="flex items-start gap-3">
                            <Link to={`/products/${item.productId}`}
                              className="w-14 h-14 bg-warm rounded-lg flex items-center justify-center shrink-0">
                              <Package size={24} className="text-accent" />
                            </Link>
                            <div className="flex-1 min-w-0">
                              <Link to={`/products/${item.productId}`}
                                className="text-sm font-medium text-gray-900 hover:text-primary line-clamp-2 leading-snug">
                                {item.name}
                              </Link>
                              <div className="text-xs text-gray-400 mt-0.5">{item.spec}</div>
                              <div className="text-xs text-primary/70 mt-0.5">${item.price.toLocaleString()} / {item.unit}</div>
                            </div>
                            <button onClick={() => removeFromCart(item.productId)}
                              className="shrink-0 p-1 -mt-0.5 text-gray-300 hover:text-danger transition-colors">
                              <Trash2 size={16} />
                            </button>
                          </div>
                          {/* 下排：數量選擇 + 小計（縮排與文字對齊） */}
                          <div className="flex items-center justify-between mt-3 pl-[68px]">
                            <div className="flex items-center border border-gray-200 rounded-lg">
                              <button onClick={() => updateCartQty(item.productId, item.qty - 1)}
                                className="px-2.5 py-1.5 text-gray-400 hover:text-gray-600 active:bg-gray-50">
                                <Minus size={14} />
                              </button>
                              <span className="px-3 py-1.5 text-sm font-medium min-w-[2.5rem] text-center">{item.qty}</span>
                              <button onClick={() => updateCartQty(item.productId, item.qty + 1)}
                                className="px-2.5 py-1.5 text-gray-400 hover:text-gray-600 active:bg-gray-50">
                                <Plus size={14} />
                              </button>
                            </div>
                            <div className="text-base font-bold text-gray-900">
                              ${(item.price * item.qty).toLocaleString()}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Summary sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-gray-100 p-5 sticky top-24">
                <h3 className="font-bold text-gray-900 mb-4">訂單摘要</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">商品小計</span>
                    <span className="font-medium">${cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 flex items-center gap-1">
                      <Truck size={14} /> 運費
                    </span>
                    {shippingFee === 0 ? (
                      <span className="text-success font-medium">免運費</span>
                    ) : (
                      <span className="font-medium">${shippingFee.toLocaleString()}</span>
                    )}
                  </div>
                  {shippingFee > 0 && (
                    <div className="text-xs text-stock-low flex items-start gap-1 bg-amber-50 rounded-lg p-2">
                      <AlertCircle size={12} className="mt-0.5 shrink-0" />
                      再加 ${(freeShippingThreshold - cartTotal).toLocaleString()} 即可免運
                    </div>
                  )}
                </div>
                <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center">
                  <span className="font-semibold text-gray-900">合計</span>
                  <span className="text-2xl font-bold text-primary">${grandTotal.toLocaleString()}</span>
                </div>
                <button onClick={() => setStep('checkout')}
                  className="w-full mt-4 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-light active:scale-[0.98] transition-all">
                  前往結帳
                </button>
                <Link to="/products" className="block text-center mt-3 text-sm text-primary hover:text-primary-light">
                  繼續採購
                </Link>
              </div>
            </div>
          </div>
        )}

        {step === 'checkout' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {/* Delivery info */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-4">配送資訊</h3>
                <div className="space-y-3 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-gray-500 mb-1">收貨人</label>
                      <input defaultValue={currentUser.contactName} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label className="block text-gray-500 mb-1">電話</label>
                      <input defaultValue={currentUser.phone} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">配送地址</label>
                    <input defaultValue={currentUser.deliveryAddress} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">期望到貨日期</label>
                    <input type="date" defaultValue="2026-04-03" className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">訂單備註</label>
                    <textarea rows={2} placeholder="如有特殊需求請在此說明..." className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary" />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-3">付款方式</h3>
                <div className="text-sm text-gray-600 bg-warm rounded-lg p-3">
                  <span className="font-medium">{currentUser.paymentTerms}</span>
                  <span className="text-gray-400 ml-2">（依合約條件）</span>
                </div>
              </div>

              {/* Order items summary */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-3">訂單商品 ({cart.length} 項)</h3>
                <div className="space-y-2">
                  {cart.map(item => (
                    <div key={item.productId} className="flex justify-between text-sm py-1">
                      <span className="text-gray-600">{item.name} x {item.qty}</span>
                      <span className="font-medium">${(item.price * item.qty).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-gray-100 p-5 sticky top-24">
                <h3 className="font-bold text-gray-900 mb-4">付款摘要</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">商品小計</span>
                    <span>${cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">運費</span>
                    <span>{shippingFee === 0 ? '免運費' : `$${shippingFee.toLocaleString()}`}</span>
                  </div>
                </div>
                <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center">
                  <span className="font-semibold">合計</span>
                  <span className="text-2xl font-bold text-primary">${grandTotal.toLocaleString()}</span>
                </div>
                <button onClick={handlePlaceOrder}
                  className="w-full mt-4 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-light active:scale-[0.98] transition-all">
                  確認送出訂單
                </button>
                <button onClick={() => setStep('cart')}
                  className="w-full mt-2 py-2 text-sm text-gray-500 hover:text-gray-700">
                  <ArrowLeft size={14} className="inline mr-1" /> 返回購物車
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
