'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { travelPackages, createOrder, TravelPackage } from '@/lib/orders';

export default function PackagesPage() {
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'alipay' | 'wechat'>('alipay');
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    // 检查用户登录状态 - 使用存储的用户信息而不是JWT验证
    const userInfo = localStorage.getItem('user_info');
    if (userInfo) {
      try {
        const parsedUser = JSON.parse(userInfo);
        setUser(parsedUser);
      } catch (error) {
        console.error('解析用户信息失败:', error);
        localStorage.removeItem('user_info');
        localStorage.removeItem('auth_token');
      }
    }
  }, []);

  const handleSelectPackage = (pkg: TravelPackage) => {
    if (!user) {
      router.push('/login');
      return;
    }
    setSelectedPackage(pkg);
    setShowPaymentModal(true);
  };

  const handlePurchase = async () => {
    if (!selectedPackage || !user) return;

    setLoading(true);
    try {
      const newOrder = await createOrder(user.id, selectedPackage.id, paymentMethod);
      setOrder(newOrder);
    } catch (error: any) {
      alert('创建订单失败: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowPaymentModal(false);
    setSelectedPackage(null);
    setOrder(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_info');
    setUser(null);
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-gray-900">旅行社套餐服务</h1>
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <span className="text-sm text-gray-700">欢迎，{user.email}</span>
                  <button onClick={handleLogout} className="text-sm text-indigo-600 hover:text-indigo-500">退出登录</button>
                </>
              ) : (
                <button onClick={() => router.push('/login')} className="text-sm text-indigo-600 hover:text-indigo-500">登录/注册</button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900">精选旅游套餐</h2>
            <p className="mt-2 text-lg text-gray-600">发现您的下一个精彩旅程</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {travelPackages.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img src={pkg.image_url} alt={pkg.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 mb-4">{pkg.description}</p>
                  <div className="mb-4">
                    <span className="text-sm text-gray-500">行程时长: {pkg.duration}</span>
                  </div>
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">行程亮点:</h4>
                    <div className="flex flex-wrap gap-2">
                      {pkg.highlights.map((highlight, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-indigo-600">¥{pkg.price}</div>
                    <button onClick={() => handleSelectPackage(pkg)} className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors">
                      立即预订
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {showPaymentModal && selectedPackage && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">预订 {selectedPackage.name}</h3>
            <div className="mb-4">
              <p className="text-sm text-gray-600">价格: ¥{selectedPackage.price}</p>
              <p className="text-sm text-gray-600">行程: {selectedPackage.duration}</p>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">选择支付方式</label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="radio" name="payment" value="alipay" checked={paymentMethod === 'alipay'} onChange={(e) => setPaymentMethod(e.target.value as 'alipay')} className="mr-2" />
                  支付宝支付
                </label>
                <label className="flex items-center">
                  <input type="radio" name="payment" value="wechat" checked={paymentMethod === 'wechat'} onChange={(e) => setPaymentMethod(e.target.value as 'wechat')} className="mr-2" />
                  微信支付
                </label>
              </div>
            </div>
            {order && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">支付二维码</h4>
                <div className="flex items-center justify-center mb-2">
                  <img src={order.payment_qr_code} alt="支付二维码" className="w-32 h-32 border-2 border-gray-300" />
                </div>
                <p className="text-sm text-gray-600 text-center">请使用{paymentMethod === 'alipay' ? '支付宝' : '微信'}扫码支付</p>
              </div>
            )}
            <div className="flex space-x-3">
              <button onClick={handleCloseModal} className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">取消</button>
              {!order && (
                <button onClick={handlePurchase} disabled={loading} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50">
                  {loading ? '处理中...' : '确认支付'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
