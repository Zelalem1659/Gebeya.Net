export const categories = [
  'Electronics',
  'Vehicles',
  'Home & Furniture',
  'Fashion',
  'Phones',
  'Services',
]

export const users = [
  { id: 'u1', name: 'Mulu Worku', role: 'seller', email: 'mulu@gebeyanet.com' },
  { id: 'u2', name: 'Abel Girma', role: 'buyer', email: 'abel@example.com' },
  { id: 'u3', name: 'Rahel Bekele', role: 'seller', email: 'rahel@gebeyanet.com' },
]

export const listings = [
  {
    id: 'l1',
    title: 'iPhone 13 Pro 256GB',
    description: 'Excellent condition, includes original charger and box.',
    price: 78000,
    category: 'Phones',
    image:
      'https://images.unsplash.com/photo-1632661674596-618e37b0f30d?auto=format&fit=crop&w=900&q=80',
    sellerId: 'u1',
    sellerName: 'Mulu Worku',
    sellerPhone: '+251911223344',
    featured: true,
  },
  {
    id: 'l2',
    title: 'Toyota Yaris 2013',
    description: 'Clean, fuel efficient, recently serviced.',
    price: 1450000,
    category: 'Vehicles',
    image:
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80',
    sellerId: 'u3',
    sellerName: 'Rahel Bekele',
    sellerPhone: '+251922334455',
    featured: false,
  },
  {
    id: 'l3',
    title: 'Modern Sofa Set',
    description: '3+2+1 sofa set, very clean and durable fabric.',
    price: 65000,
    category: 'Home & Furniture',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    sellerId: 'u1',
    sellerName: 'Mulu Worku',
    sellerPhone: '+251911223344',
    featured: true,
  },
]

export const contactRequests = [
  {
    id: 'c1',
    listingId: 'l1',
    listingTitle: 'iPhone 13 Pro 256GB',
    buyerName: 'Abel Girma',
    buyerPhone: '+251933445566',
    message: 'I am interested. Please call me this evening.',
    status: 'new',
  },
]

export const revenueModels = [
  'Free basic listing',
  'Paid featured listing',
  'Paid premium seller account',
  'Future paid contact leads',
]
