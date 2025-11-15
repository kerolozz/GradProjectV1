import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  UserPlusIcon,
  ChatBubbleLeftIcon,
  BookmarkIcon,
} from '@heroicons/react/24/outline';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import { mockInfluencers } from '../../../data/mockData';
import { animations } from '../../../config/theme';

const CreatorsDirectory = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNiches, setSelectedNiches] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'

  const niches = ['Fashion', 'Beauty', 'Tech', 'Gaming', 'Fitness', 'Food', 'Travel', 'Lifestyle'];

  const platformIcons = {
    instagram: '📷',
    tiktok: '🎵',
    youtube: '▶️',
    twitter: '🐦',
    facebook: '👍',
  };

  const filteredInfluencers = mockInfluencers.filter(influencer => {
    const matchesSearch = influencer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          influencer.bio.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesNiche = selectedNiches.length === 0 || 
                         influencer.niches.some(niche => selectedNiches.includes(niche));
    return matchesSearch && matchesNiche;
  });

  const toggleNiche = (niche) => {
    setSelectedNiches(prev =>
      prev.includes(niche)
        ? prev.filter(n => n !== niche)
        : [...prev, niche]
    );
  };

  return (
    <div className="min-h-screen p-8">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={animations.fadeInUp}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-white mb-2">Creator Directory</h1>
        <p className="text-gray-400">Discover and connect with influencers</p>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={animations.fadeInUp}
        className="mb-6"
      >
        <Card>
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, niche, or description..."
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-[#ff6b35]/20 text-white placeholder-gray-400 focus:outline-none focus:border-[#ff6b35]/50 focus:ring-2 focus:ring-[#ff6b35]/20 transition-all"
              />
            </div>

            {/* Niche Filters */}
            <div>
              <p className="text-sm text-gray-400 mb-3 flex items-center gap-2">
                <FunnelIcon className="w-4 h-4" />
                Filter by Niche
              </p>
              <div className="flex flex-wrap gap-2">
                {niches.map((niche) => (
                  <button
                    key={niche}
                    onClick={() => toggleNiche(niche)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                      selectedNiches.includes(niche)
                        ? 'bg-gradient-to-r from-[#ff6b35] to-[#ff8c42] text-white shadow-lg shadow-[#ff6b35]/30'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                    }`}
                  >
                    {niche}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Results Count */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-gray-400">
          Showing <span className="text-white font-semibold">{filteredInfluencers.length}</span> creators
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-2 rounded-lg transition-all ${
              viewMode === 'grid' 
                ? 'bg-[#ff6b35]/20 text-[#ff6b35]' 
                : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`px-3 py-2 rounded-lg transition-all ${
              viewMode === 'table' 
                ? 'bg-[#ff6b35]/20 text-[#ff6b35]' 
                : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            Table
          </button>
        </div>
      </div>

      {/* Creators Grid */}
      <motion.div
        variants={animations.staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredInfluencers.map((influencer, index) => (
          <motion.div
            key={influencer.id}
            variants={animations.fadeInUp}
            transition={{ delay: index * 0.1 }}
          >
            <Card hoverable className="h-full">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={influencer.avatar}
                    alt={influencer.name}
                    className="w-16 h-16 rounded-full border-2 border-[#ff6b35]/30"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white">{influencer.name}</h3>
                    <p className="text-sm text-gray-400">{influencer.location}</p>
                  </div>
                </div>
                <button className="p-2 rounded-lg hover:bg-[#ff6b35]/20 transition-colors">
                  <BookmarkIcon className="w-5 h-5 text-gray-400 hover:text-[#ff6b35]" />
                </button>
              </div>

              {/* Bio */}
              <p className="text-sm text-gray-300 mb-4 line-clamp-2">{influencer.bio}</p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Total Reach</p>
                  <p className="text-lg font-bold text-white">
                    {(influencer.totalFollowers / 1000).toFixed(0)}K
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Engagement</p>
                  <p className="text-lg font-bold text-[#ff6b35]">
                    {influencer.avgEngagementRate}%
                  </p>
                </div>
              </div>

              {/* Platforms */}
              <div className="mb-4">
                <p className="text-xs text-gray-400 mb-2">Platforms</p>
                <div className="flex gap-2">
                  {influencer.platforms.map((platform, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10"
                    >
                      <span>{platformIcons[platform.name]}</span>
                      <span className="text-xs font-medium text-white">
                        {(platform.followers / 1000).toFixed(0)}K
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Niches */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {influencer.niches.map((niche, idx) => (
                    <Badge key={idx} variant="primary">
                      {niche}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Rate */}
              {influencer.rate && (
                <div className="mb-4 p-3 rounded-lg bg-gradient-to-r from-[#ff6b35]/10 to-transparent border border-[#ff6b35]/20">
                  <p className="text-xs text-gray-400">Rate per post</p>
                  <p className="text-xl font-bold text-[#ff6b35]">${influencer.rate.toLocaleString()}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="primary" fullWidth icon={UserPlusIcon}>
                  Invite
                </Button>
                <Button variant="secondary" icon={ChatBubbleLeftIcon}>
                  Message
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredInfluencers.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
            <MagnifyingGlassIcon className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No creators found</h3>
          <p className="text-gray-400">Try adjusting your search or filters</p>
        </motion.div>
      )}
    </div>
  );
};

export default CreatorsDirectory;

