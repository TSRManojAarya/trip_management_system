export const mockDb = {
  users: [
    {
      _id: 'admin1',
      name: 'Admin User',
      email: 'admin@test.com',
      password: '$2b$10$vfe7OVMVb25F8IjrOu5bhusTZw8x/9oXfBMI0PKM/HnONV9sf97hG', // password123
      role: 'admin'
    },
    {
      _id: 'user1',
      name: 'Regular User',
      email: 'user@test.com',
      password: '$2b$10$vfe7OVMVb25F8IjrOu5bhusTZw8x/9oXfBMI0PKM/HnONV9sf97hG', // password123
      role: 'user'
    }
  ] as any[],
  trips: [] as any[],
  destinations: [
    {
      _id: '1',
      name: 'Bali',
      country: 'Indonesia',
      description: 'A tropical paradise known for its beaches, coral reefs, and volcanic mountains.',
      images: ['https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80'],
      popularAttractions: ['Ubud Monkey Forest', 'Tanah Lot', 'Uluwatu Temple'],
      rating: 4.8,
      estimatedCost: 85000,
      coordinates: { lat: -8.4095, lng: 115.1889 }
    },
    {
      _id: '2',
      name: 'Paris',
      country: 'France',
      description: 'The city of light, famous for its art, fashion, gastronomy, and culture.',
      images: ['https://images.unsplash.com/photo-1502602898657-3e9076113846?auto=format&fit=crop&w=800&q=80'],
      popularAttractions: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame'],
      rating: 4.9,
      estimatedCost: 150000,
      coordinates: { lat: 48.8566, lng: 2.3522 }
    },
    {
      _id: '3',
      name: 'Kyoto',
      country: 'Japan',
      description: 'Famous for its classical Buddhist temples, gardens, imperial palaces, and traditional wooden houses.',
      images: ['https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80'],
      popularAttractions: ['Fushimi Inari Taisha', 'Kinkaku-ji', 'Arashiyama'],
      rating: 4.7,
      estimatedCost: 120000,
      coordinates: { lat: 35.0116, lng: 135.7681 }
    }
  ],
  announcements: [
    { _id: '1', title: 'System Maintenance', message: 'The platform will be down for scheduled maintenance on Sunday at 2 AM EST.', type: 'warning', date: '2026-03-10', status: 'active' },
    { _id: '2', title: 'New Destinations Added', message: 'We have just added 50 new destinations in Southeast Asia. Check them out!', type: 'success', date: '2026-03-05', status: 'active' },
    { _id: '3', title: 'Platform Update v2.1', message: 'New features including collaborative trip planning are now live.', type: 'info', date: '2026-02-28', status: 'archived' },
  ] as any[],
  settings: null as any
};
