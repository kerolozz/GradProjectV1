// Mock Data for UI Development

export const mockUser = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=ff6b35&color=fff',
  role: 'owner', // 'owner', 'influencer', or 'dual'
  roles: ['owner', 'influencer'], // For dual-role users
};

export const mockCampaigns = [
  {
    id: 1,
    name: 'Summer Fashion Launch 2025',
    status: 'active',
    budget: 50000,
    spent: 32000,
    influencers: 12,
    posts: 45,
    reach: 2500000,
    engagement: 125000,
    engagementRate: 5.0,
    startDate: '2025-06-01',
    endDate: '2025-08-31',
    thumbnail: '/assets/campaign1.jpg',
    description: 'Launch our new summer collection with top fashion influencers',
  },
  {
    id: 2,
    name: 'Tech Product Review Campaign',
    status: 'active',
    budget: 30000,
    spent: 15000,
    influencers: 8,
    posts: 24,
    reach: 1800000,
    engagement: 90000,
    engagementRate: 5.0,
    startDate: '2025-05-15',
    endDate: '2025-07-15',
    thumbnail: '/assets/campaign2.jpg',
    description: 'Review and promote our latest tech gadget',
  },
  {
    id: 3,
    name: 'Fitness Challenge 2025',
    status: 'completed',
    budget: 25000,
    spent: 25000,
    influencers: 15,
    posts: 60,
    reach: 3200000,
    engagement: 192000,
    engagementRate: 6.0,
    startDate: '2025-01-01',
    endDate: '2025-03-31',
    thumbnail: '/assets/campaign3.jpg',
    description: '90-day fitness challenge with influencers',
  },
];

export const mockInfluencers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=ff6b35&color=fff',
    bio: 'Fashion & Lifestyle content creator | 500K+ followers | NYC 🗽',
    platforms: [
      { name: 'instagram', followers: 350000, engagementRate: 5.2 },
      { name: 'tiktok', followers: 180000, engagementRate: 7.8 },
    ],
    totalFollowers: 530000,
    avgEngagementRate: 6.5,
    niches: ['Fashion', 'Lifestyle', 'Beauty'],
    rate: 2500,
    location: 'New York, USA',
  },
  {
    id: 2,
    name: 'Mike Chen',
    avatar: 'https://ui-avatars.com/api/?name=Mike+Chen&background=ff8c42&color=fff',
    bio: 'Tech Reviewer | Gadget Enthusiast | 1M+ subscribers',
    platforms: [
      { name: 'youtube', followers: 1200000, engagementRate: 4.5 },
      { name: 'twitter', followers: 85000, engagementRate: 3.2 },
    ],
    totalFollowers: 1285000,
    avgEngagementRate: 3.9,
    niches: ['Tech', 'Gaming', 'Reviews'],
    rate: 5000,
    location: 'San Francisco, USA',
  },
  {
    id: 3,
    name: 'Emma Wilson',
    avatar: 'https://ui-avatars.com/api/?name=Emma+Wilson&background=ffa726&color=fff',
    bio: 'Fitness Coach | Wellness Advocate | Inspiring healthy lifestyles',
    platforms: [
      { name: 'instagram', followers: 425000, engagementRate: 8.1 },
      { name: 'youtube', followers: 280000, engagementRate: 5.3 },
    ],
    totalFollowers: 705000,
    avgEngagementRate: 6.7,
    niches: ['Fitness', 'Health', 'Wellness'],
    rate: 3500,
    location: 'Los Angeles, USA',
  },
];

export const mockApplications = [
  {
    id: 1,
    influencer: mockInfluencers[0],
    campaign: mockCampaigns[0],
    appliedDate: '2025-05-10',
    status: 'under_review',
    proposal: 'I would love to be part of this campaign. My audience aligns perfectly with your target demographic...',
  },
  {
    id: 2,
    influencer: mockInfluencers[1],
    campaign: mockCampaigns[1],
    appliedDate: '2025-05-08',
    status: 'accepted',
    proposal: 'As a tech reviewer with extensive experience, I can provide detailed and honest reviews...',
  },
];

export const mockInvitations = [
  {
    id: 1,
    influencer: mockInfluencers[2],
    campaign: mockCampaigns[0],
    invitedDate: '2025-05-05',
    status: 'sent',
    expiryDate: '2025-05-20',
  },
  {
    id: 2,
    influencer: mockInfluencers[0],
    campaign: mockCampaigns[1],
    invitedDate: '2025-05-01',
    status: 'accepted',
    expiryDate: '2025-05-15',
  },
];

export const mockNotifications = [
  {
    id: 1,
    type: 'application',
    title: 'New Application',
    description: 'Sarah Johnson applied to Summer Fashion Launch 2025',
    timestamp: '5m ago',
    read: false,
  },
  {
    id: 2,
    type: 'approval',
    title: 'Content Approved',
    description: 'Your Instagram post for Tech Product Review has been approved',
    timestamp: '2h ago',
    read: false,
  },
  {
    id: 3,
    type: 'message',
    title: 'New Message',
    description: 'Mike Chen sent you a message',
    timestamp: 'Yesterday',
    read: true,
  },
];

export const mockMessages = [
  {
    id: 1,
    participant: mockInfluencers[0],
    lastMessage: 'Thanks for the opportunity! When do we start?',
    timestamp: '10m ago',
    unreadCount: 2,
    campaign: mockCampaigns[0],
  },
  {
    id: 2,
    participant: mockInfluencers[1],
    lastMessage: 'I\'ve uploaded the draft content for review',
    timestamp: '1h ago',
    unreadCount: 0,
    campaign: mockCampaigns[1],
  },
];

export const mockChannels = [
  {
    id: 1,
    platform: 'instagram',
    username: '@brandofficial',
    followers: 125000,
    engagementRate: 4.2,
    status: 'connected',
    avatar: 'https://ui-avatars.com/api/?name=Instagram&background=E4405F&color=fff',
  },
  {
    id: 2,
    platform: 'tiktok',
    username: '@brandofficial',
    followers: 89000,
    engagementRate: 6.8,
    status: 'connected',
    avatar: 'https://ui-avatars.com/api/?name=TikTok&background=000000&color=fff',
  },
  {
    id: 3,
    platform: 'facebook',
    username: 'Brand Official',
    followers: 56000,
    engagementRate: 2.1,
    status: 'connected',
    avatar: 'https://ui-avatars.com/api/?name=Facebook&background=1877F2&color=fff',
  },
];

export const mockScheduledPosts = [
  {
    id: 1,
    platform: 'instagram',
    caption: 'Check out our new summer collection! ☀️ #SummerFashion',
    scheduledDate: '2025-06-15',
    scheduledTime: '10:00',
    status: 'scheduled',
    thumbnail: '/assets/post1.jpg',
  },
  {
    id: 2,
    platform: 'tiktok',
    caption: 'Behind the scenes of our photoshoot 📸',
    scheduledDate: '2025-06-16',
    scheduledTime: '14:30',
    status: 'scheduled',
    thumbnail: '/assets/post2.jpg',
  },
];

export const mockAnalyticsData = {
  overview: {
    totalCampaigns: 8,
    totalInfluencers: 42,
    totalBudgetSpent: 125000,
    totalReach: 8500000,
    totalEngagement: 425000,
    avgEngagementRate: 5.0,
    roi: 320,
  },
  reachOverTime: [
    { date: '2025-01', reach: 500000 },
    { date: '2025-02', reach: 750000 },
    { date: '2025-03', reach: 1200000 },
    { date: '2025-04', reach: 1800000 },
    { date: '2025-05', reach: 2500000 },
  ],
  engagementOverTime: [
    { date: '2025-01', engagement: 25000 },
    { date: '2025-02', engagement: 37500 },
    { date: '2025-03', engagement: 60000 },
    { date: '2025-04', engagement: 90000 },
    { date: '2025-05', engagement: 125000 },
  ],
};

export const mockOwnerKPIs = [
  {
    title: 'Active Campaigns',
    value: '8',
    trend: 'up',
    trendValue: '+12%',
  },
  {
    title: 'Total Influencers',
    value: '42',
    trend: 'up',
    trendValue: '+8',
  },
  {
    title: 'Total Reach',
    value: '8.5M',
    trend: 'up',
    trendValue: '+25%',
  },
  {
    title: 'Engagement Rate',
    value: '5.2%',
    trend: 'up',
    trendValue: '+0.8%',
  },
];

export const mockInfluencerKPIs = [
  {
    title: 'Active Campaigns',
    value: '3',
    trend: 'up',
    trendValue: '+1',
  },
  {
    title: 'Pending Offers',
    value: '5',
    trend: 'up',
    trendValue: '+2',
  },
  {
    title: 'Total Earnings',
    value: '$12,500',
    trend: 'up',
    trendValue: '+$2.5K',
  },
  {
    title: 'Avg. Engagement',
    value: '6.8%',
    trend: 'up',
    trendValue: '+0.5%',
  },
];

