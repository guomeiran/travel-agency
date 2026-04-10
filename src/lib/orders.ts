import { supabase } from './supabase';

export interface Order {
  id: string;
  user_id: string;
  package_id: string;
  package_name: string;
  price: number;
  status: 'pending' | 'paid' | 'cancelled';
  payment_method?: 'alipay' | 'wechat';
  payment_qr_code?: string;
  created_at: string;
  updated_at: string;
}

export interface TravelPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  duration: string;
  highlights: string[];
}

export const travelPackages: TravelPackage[] = [
  {
    id: 'pkg1',
    name: '山水风光三日游',
    description: '欣赏美丽的山水风景，体验自然之美',
    price: 1299,
    image_url: 'https://www.zjjlsgl.com/uploads/2025/0819/d1cadf7a06967f198cd429e07ebe6920_550x372.png',
    duration: '3天2夜',
    highlights: ['山水风光', '自然氧吧', '摄影圣地']
  },
  {
    id: 'pkg2',
    name: '古镇文化探索游',
    description: '漫步古镇，感受历史文化底蕴',
    price: 899,
    image_url: 'https://www.zjjlsgl.com/uploads/2025/0819/2e37d34674707b9497ac579498d021ff_550x372.png',
    duration: '2天1夜',
    highlights: ['古镇风情', '文化体验', '传统美食']
  },
  {
    id: 'pkg3',
    name: '自然生态体验游',
    description: '深入自然，体验生态之美',
    price: 1599,
    image_url: 'https://www.zjjlsgl.com/uploads/2025/0819/0f961eb67f4efbb9a2fd1bdb4734377e_550x372.png',
    duration: '4天3夜',
    highlights: ['生态体验', '户外探险', '星空露营']
  },
  {
    id: 'pkg4',
    name: '城市风光休闲游',
    description: '现代都市风光，享受城市生活',
    price: 799,
    image_url: 'https://www.zjjlsgl.com/uploads/2025/0819/4d23d663febe45fcedd04d85a82f7a5a_550x372.png',
    duration: '1天',
    highlights: ['城市观光', '购物体验', '美食之旅']
  },
  {
    id: 'pkg5',
    name: '户外探险挑战游',
    description: '挑战自我，体验刺激的户外活动',
    price: 1899,
    image_url: 'https://www.zjjlsgl.com/uploads/2025/0819/1a2d042bb7464810aadde10cd35c5ad7_550x372.png',
    duration: '5天4夜',
    highlights: ['户外挑战', '团队协作', '极限体验']
  }
];

export async function createOrder(
  user_id: string,
  package_id: string,
  payment_method: 'alipay' | 'wechat'
): Promise<Order> {
  const pkg = travelPackages.find(p => p.id === package_id);
  if (!pkg) {
    throw new Error('套餐不存在');
  }

  // 生成支付二维码（这里应该是真实的支付接口调用）
  const payment_qr_code = generatePaymentQRCode(payment_method, pkg.price);

  const { data, error } = await supabase
    .from('orders')
    .insert([{
      user_id,
      package_id,
      package_name: pkg.name,
      price: pkg.price,
      payment_method,
      payment_qr_code,
      status: 'pending'
    }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getUserOrders(user_id: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', user_id)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function updateOrderStatus(order_id: string, status: 'paid' | 'cancelled') {
  const { data, error } = await supabase
    .from('orders')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', order_id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

function generatePaymentQRCode(method: 'alipay' | 'wechat', amount: number): string {
  // 这里应该调用真实的支付接口生成二维码
  // 现在返回模拟的二维码数据
  const timestamp = Date.now();
  return `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==`;
}
