import React from 'react';
import { motion } from 'framer-motion';
import {
  BriefcaseIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  SparklesIcon,
  ClockIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import KPICard from '../../../components/common/KPICard';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import { mockInfluencerKPIs, mockCampaigns } from '../../../data/mockData';
import { animations } from '../../../config/theme';

const InfluencerDashboard = () => {
  // Mock data for influencer view
  const activeCampaigns = [
    { ...mockCampaigns[0], myRole: 'Content Creator', deadline: '2025-06-20', status: 'in_progress' },
    { ...mockCampaigns[1], myRole: 'Brand Ambassador', deadline: '2025-06-15', status: 'in_progress' },
  ];

  const pendingOffers = [
    { id: 1, campaign: 'Summer Fashion Launch 2025', brand: 'FashionCo', compensation: '$2,500', deadline: '2025-06-10' },
    { id: 2, campaign: 'Fitness Challenge 2025', brand: 'FitLife', compensation: '$1,800', deadline: '2025-06-12' },
  ];

  const upcomingDeadlines = [
    { id: 1, task: 'Instagram Post #1', campaign: 'Summer Fashion Launch', dueDate: '2025-06-15', status: 'pending' },
    { id: 2, task: 'TikTok Video Review', campaign: 'Tech Product Review', dueDate: '2025-06-17', status: 'draft' },
    { id: 3, task: 'Instagram Story #2', campaign: 'Summer Fashion Launch', dueDate: '2025-06-18', status: 'submitted' },
  ];

  return (
    <div className="min-h-screen p-8">
      {/* Welcome Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={animations.fadeInUp}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-white mb-2">
          Welcome back, <span className="text-[#ff6b35]">Sarah</span>! 🌟
        </h1>
        <p className="text-gray-400">Let's create amazing content today</p>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        variants={animations.staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        <motion.div variants={animations.fadeInUp}>
          <KPICard
            title="Active Campaigns"
            value="3"
            icon={BriefcaseIcon}
            trend="up"
            trendValue="+1"
          />
        </motion.div>
        <motion.div variants={animations.fadeInUp}>
          <KPICard
            title="Pending Offers"
            value="5"
            icon={SparklesIcon}
            trend="up"
            trendValue="+2"
          />
        </motion.div>
        <motion.div variants={animations.fadeInUp}>
          <KPICard
            title="Total Earnings"
            value="$12,500"
            icon={CurrencyDollarIcon}
            trend="up"
            trendValue="+$2.5K"
          />
        </motion.div>
        <motion.div variants={animations.fadeInUp}>
          <KPICard
            title="Avg. Engagement"
            value="6.8%"
            icon={ChartBarIcon}
            trend="up"
            trendValue="+0.5%"
          />
        </motion.div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Campaigns */}
        <motion.div
          variants={animations.fadeInUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-2"
        >
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">My Active Campaigns</h2>
              <Button variant="secondary" size="sm">View All</Button>
            </div>

            <div className="space-y-4">
              {activeCampaigns.map((campaign, index) => (
                <motion.div
                  key={campaign.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-5 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-[#ff6b35]/10 hover:border-[#ff6b35]/30 transition-all group cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-[#ff6b35] transition-colors">
                        {campaign.name}
                      </h3>
                      <p className="text-sm text-gray-400">{campaign.myRole}</p>
                    </div>
                    <Badge variant="success">Active</Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Posts Due</p>
                      <p className="text-lg font-bold text-white">3</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Completed</p>
                      <p className="text-lg font-bold text-[#ff6b35]">2</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Deadline</p>
                      <p className="text-sm font-semibold text-white">{campaign.deadline}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <ClockIcon className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-400">Next: Instagram Post due in 3 days</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Upcoming Deadlines */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">Upcoming Deadlines</h3>
              <div className="space-y-3">
                {upcomingDeadlines.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        task.status === 'submitted' ? 'bg-blue-400' :
                        task.status === 'draft' ? 'bg-yellow-400' :
                        'bg-gray-400'
                      }`} />
                      <div>
                        <p className="text-sm font-medium text-white">{task.task}</p>
                        <p className="text-xs text-gray-400">{task.campaign}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-white font-medium">{task.dueDate}</p>
                      <Badge variant={
                        task.status === 'submitted' ? 'info' :
                        task.status === 'draft' ? 'warning' :
                        'default'
                      } className="mt-1">
                        {task.status}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <motion.div
            variants={animations.fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <Card>
              <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button variant="primary" fullWidth icon={SparklesIcon}>
                  Discover Campaigns
                </Button>
                <Button variant="secondary" fullWidth icon={CheckCircleIcon}>
                  Submit Content
                </Button>
                <Button variant="secondary" fullWidth icon={ChartBarIcon}>
                  View Analytics
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Pending Offers */}
          <motion.div
            variants={animations.fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Pending Offers</h2>
                <Badge variant="primary">{pendingOffers.length}</Badge>
              </div>

              <div className="space-y-4">
                {pendingOffers.map((offer, index) => (
                  <motion.div
                    key={offer.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 rounded-lg bg-gradient-to-br from-[#ff6b35]/10 to-transparent border border-[#ff6b35]/20 hover:border-[#ff6b35]/40 transition-all"
                  >
                    <div className="mb-3">
                      <h3 className="text-sm font-semibold text-white mb-1">{offer.campaign}</h3>
                      <p className="text-xs text-gray-400">{offer.brand}</p>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-xs text-gray-400">Compensation</p>
                        <p className="text-lg font-bold text-[#ff6b35]">{offer.compensation}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Expires</p>
                        <p className="text-xs font-medium text-white">{offer.deadline}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="primary" size="sm" fullWidth>Accept</Button>
                      <Button variant="outline" size="sm" fullWidth>Review</Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Performance Snapshot */}
          <motion.div
            variants={animations.fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <Card>
              <h2 className="text-xl font-bold text-white mb-4">This Month</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Content Delivered</span>
                  <span className="text-lg font-bold text-white">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Approval Rate</span>
                  <span className="text-lg font-bold text-green-400">95%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Avg. Engagement</span>
                  <span className="text-lg font-bold text-[#ff6b35]">6.8%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Earnings</span>
                  <span className="text-lg font-bold text-white">$4,200</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default InfluencerDashboard;

