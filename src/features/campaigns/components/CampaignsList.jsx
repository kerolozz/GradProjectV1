import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FunnelIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  EyeIcon,
} from '@heroicons/react/24/outline';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import Table from '../../../components/common/Table';
import { mockCampaigns } from '../../../data/mockData';
import { animations } from '../../../config/theme';

const CampaignsList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortColumn, setSortColumn] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  const filteredCampaigns = mockCampaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      key: 'name',
      label: 'Campaign Name',
      sortable: true,
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#ff6b35]/20 to-[#ff8c42]/20 flex items-center justify-center">
            <span className="text-[#ff6b35] font-bold text-lg">{value.charAt(0)}</span>
          </div>
          <div>
            <p className="font-semibold text-white">{value}</p>
            <p className="text-xs text-gray-400">{row.description.substring(0, 50)}...</p>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <Badge variant={
          value === 'active' ? 'success' :
          value === 'completed' ? 'info' :
          value === 'draft' ? 'warning' :
          'default'
        }>
          {value}
        </Badge>
      ),
    },
    {
      key: 'influencers',
      label: 'Influencers',
      sortable: true,
      render: (value) => <span className="font-semibold">{value}</span>,
    },
    {
      key: 'budget',
      label: 'Budget',
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="font-semibold text-white">${value.toLocaleString()}</p>
          <p className="text-xs text-gray-400">
            ${row.spent.toLocaleString()} spent
          </p>
        </div>
      ),
    },
    {
      key: 'reach',
      label: 'Reach',
      sortable: true,
      render: (value) => (
        <span className="font-semibold text-[#ff6b35]">
          {(value / 1000000).toFixed(1)}M
        </span>
      ),
    },
    {
      key: 'engagementRate',
      label: 'Eng. Rate',
      sortable: true,
      render: (value) => (
        <span className="font-semibold text-green-400">{value}%</span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" icon={EyeIcon}>
            View
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen p-8">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={animations.fadeInUp}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Campaigns</h1>
            <p className="text-gray-400">Manage all your marketing campaigns</p>
          </div>
          <Button variant="primary" size="lg" icon={PlusIcon}>
            Create Campaign
          </Button>
        </div>
      </motion.div>

      {/* Filters and Search */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={animations.fadeInUp}
      >
        <Card className="mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search campaigns..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-[#ff6b35]/20 text-white placeholder-gray-400 focus:outline-none focus:border-[#ff6b35]/50 focus:ring-2 focus:ring-[#ff6b35]/20 transition-all"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div className="flex gap-2">
              {['all', 'active', 'completed', 'draft'].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all ${
                    statusFilter === status
                      ? 'bg-gradient-to-r from-[#ff6b35] to-[#ff8c42] text-white'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Campaigns Table */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={animations.fadeInUp}
      >
        <Card>
          <Table
            columns={columns}
            data={filteredCampaigns}
            sortColumn={sortColumn}
            sortDirection={sortDirection}
            onSort={(column, direction) => {
              setSortColumn(column);
              setSortDirection(direction);
            }}
            onRowClick={(campaign) => console.log('View campaign:', campaign)}
          />
        </Card>
      </motion.div>
    </div>
  );
};

export default CampaignsList;

