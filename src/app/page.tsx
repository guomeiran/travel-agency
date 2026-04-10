import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-gray-900">旅行社套餐服务</h1>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-sm text-indigo-600 hover:text-indigo-500 font-medium">登录</Link>
              <Link href="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors">注册</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">发现您的<span className="text-indigo-600"> 梦想之旅</span></h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-500">精选旅游套餐，专业导游服务，让您的每一次旅行都成为美好回忆</p>
          <div className="mt-10">
            <Link href="/packages" className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">立即开始旅行</Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">精选路线</h3>
            <p className="text-gray-600">专业团队精心设计的旅游路线，涵盖自然风光、历史文化、现代都市等多样体验</p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">专业服务</h3>
            <p className="text-gray-600">经验丰富的导游团队，贴心周到的服务，让您的旅行安全、舒适、愉快</p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">透明价格</h3>
            <p className="text-gray-600">明码标价，无隐形消费，支持多种支付方式，让您的消费明明白白</p>
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">热门套餐推荐</h2>
          <p className="text-lg text-gray-600">精选最受欢迎的旅行套餐，总有一款适合您</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://www.zjjlsgl.com/uploads/2025/0819/d1cadf7a06967f198cd429e07ebe6920_550x372.png" alt="山水风光" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">山水风光三日游</h3>
              <p className="text-gray-600 mb-4">欣赏美丽的山水风景，体验自然之美</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-indigo-600">¥1,299</span>
                <Link href="/packages" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors">查看详情</Link>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://www.zjjlsgl.com/uploads/2025/0819/2e37d34674707b9497ac579498d021ff_550x372.png" alt="古镇文化" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">古镇文化探索游</h3>
              <p className="text-gray-600 mb-4">漫步古镇，感受历史文化底蕴</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-indigo-600">¥899</span>
                <Link href="/packages" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors">查看详情</Link>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src="https://www.zjjlsgl.com/uploads/2025/0819/0f961eb67f4efbb9a2fd1bdb4734377e_550x372.png" alt="自然生态" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">自然生态体验游</h3>
              <p className="text-gray-600 mb-4">深入自然，体验生态之美</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-indigo-600">¥1,599</span>
                <Link href="/packages" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors">查看详情</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-indigo-600 rounded-lg p-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">准备好开始您的旅程了吗？</h2>
          <p className="text-xl text-indigo-100 mb-8">立即注册账户，享受专属优惠和个性化服务</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="bg-white text-indigo-600 px-8 py-3 rounded-md font-medium hover:bg-gray-50 transition-colors">立即注册</Link>
            <Link href="/packages" className="border-2 border-white text-white px-8 py-3 rounded-md font-medium hover:bg-white hover:text-indigo-600 transition-colors">浏览套餐</Link>
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4">旅行社套餐服务</h3>
            <p className="text-gray-300 mb-4">专业的旅游服务，让您的每一次旅行都成为美好回忆</p>
            <p className="text-gray-400 text-sm">© 2026 旅行社套餐服务. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
