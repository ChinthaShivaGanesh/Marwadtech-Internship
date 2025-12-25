// Mock products data
export const mockProducts = Array.from({ length: 35 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: Math.floor(Math.random() * 1000) + 100,
  category: ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'][Math.floor(Math.random() * 5)],
  stock: Math.floor(Math.random() * 100),
  status: Math.random() > 0.3 ? 'Active' : 'Inactive',
  description: `Description for product ${i + 1}`,
  createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString()
}));

// Mock dashboard data
export const getDashboardData = (filter = 'today') => {
  const data = {
    today: {
      totalUsers: 1245,
      totalProducts: 356,
      totalOrders: 89,
      totalRevenue: 125600
    },
    yesterday: {
      totalUsers: 1120,
      totalProducts: 345,
      totalOrders: 78,
      totalRevenue: 109800
    },
    weekly: {
      totalUsers: 8560,
      totalProducts: 356,
      totalOrders: 623,
      totalRevenue: 856000
    },
    monthly: {
      totalUsers: 32450,
      totalProducts: 356,
      totalOrders: 2450,
      totalRevenue: 3245000
    }
  };
  
  return data[filter] || data.today;
};

// Mock uploaded images
export const mockUploadedImages = [
  { id: 1, url: 'https://via.placeholder.com/300x200', name: 'product1.jpg', uploadedAt: '2024-01-15' },
  { id: 2, url: 'https://via.placeholder.com/300x200/008000', name: 'product2.jpg', uploadedAt: '2024-01-14' },
  { id: 3, url: 'https://via.placeholder.com/300x200/0000ff', name: 'product3.jpg', uploadedAt: '2024-01-13' },
];