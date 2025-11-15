import React from 'react';
import { motion } from 'framer-motion';
import {
  MegaphoneIcon,
  UsersIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  EyeIcon,
} from '@heroicons/react/24/outline';
import KPICard from '../../../components/common/KPICard';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import { mockCampaigns, mockInfluencers, mockOwnerKPIs, mockApplications } from '../../../data/mockData';
import { animations } from '../../../config/theme';

const OwnerDashboard = () => {
  const activeCampaigns = mockCampaigns.filter(c => c.status === 'active');
  const recentApplications = mockApplications.slice(0, 5);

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
          Welcome back, <span className="text-[#ff6b35]">John</span>! 👋
        </h1>
        <p className="text-gray-400">Here's what's happening with your campaigns today</p>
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
            value="8"
            icon={MegaphoneIcon}
            trend="up"
            trendValue="+12%"
          />
        </motion.div>
        <motion.div variants={animations.fadeInUp}>
          <KPICard
            title="Total Influencers"
            value="42"
            icon={UsersIcon}
            trend="up"
            trendValue="+8"
          />
        </motion.div>
        <motion.div variants={animations.fadeInUp}>
          <KPICard
            title="Total Reach"
            value="8.5M"
            icon={EyeIcon}
            trend="up"
            trendValue="+25%"
          />
        </motion.div>
        <motion.div variants={animations.fadeInUp}>
          <KPICard
            title="Avg. Engagement"
            value="5.2%"
            icon={ArrowTrendingUpIcon}
            trend="up"
            trendValue="+0.8%"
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
              <h2 className="text-2xl font-bold text-white">Active Campaigns</h2>
              <Button variant="secondary" size="sm">View All</Button>
            </div>

            <div className="space-y-4">
              {activeCampaigns.map((campaign, index) => (
                <motion.div
                  key={campaign.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-[#ff6b35]/10 hover:border-[#ff6b35]/30 transition-all group cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-[#ff6b35] transition-colors">
                        {campaign.name}
                      </h3>
                      <p className="text-sm text-gray-400 line-clamp-1">{campaign.description}</p>
                    </div>
                    <Badge variant={campaign.status === 'active' ? 'success' : 'default'}>
                      {campaign.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-4 gap-4 mt-4">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Influencers</p>
                      <p className="text-lg font-bold text-white">{campaign.influencers}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Posts</p>
                      <p className="text-lg font-bold text-white">{campaign.posts}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Reach</p>
                      <p className="text-lg font-bold text-white">
                        {(campaign.reach / 1000000).toFixed(1)}M
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Eng. Rate</p>
                      <p className="text-lg font-bold text-[#ff6b35]">{campaign.engagementRate}%</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                      <span>Budget Progress</span>
                      <span>${campaign.spent.toLocaleString()} / ${campaign.budget.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-[#ff6b35] to-[#ffa726] rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions & Recent Activity */}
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
                <Button variant="primary" fullWidth icon={MegaphoneIcon}>
                  Create Campaign
                </Button>
                <Button variant="secondary" fullWidth icon={UsersIcon}>
                  Browse Creators
                </Button>
                <Button variant="secondary" fullWidth icon={ChartBarIcon}>
                  View Analytics
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Recent Applications */}
          <motion.div
            variants={animations.fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Recent Applications</h2>
                <Badge variant="primary">{recentApplications.length} New</Badge>
              </div>

              <div className="space-y-3">
                {recentApplications.map((application, index) => (
                  <motion.div
                    key={application.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={application.influencer.avatar}
                        alt={application.influencer.name}
                        className="w-10 h-10 rounded-full border-2 border-[#ff6b35]/30"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate group-hover:text-[#ff6b35] transition-colors">
                          {application.influencer.name}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          {application.campaign.name}
                        </p>
                      </div>
                      <Badge variant={
                        application.status === 'accepted' ? 'success' :
                        application.status === 'rejected' ? 'error' :
                        'warning'
                      }>
                        {application.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button variant="ghost" fullWidth className="mt-4">
                View All Applications
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;

