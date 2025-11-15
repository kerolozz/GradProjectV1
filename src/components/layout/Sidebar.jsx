import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  HomeIcon,
  MegaphoneIcon,
  PlusCircleIcon,
  EnvelopeIcon,
  DocumentCheckIcon,
  UsersIcon,
  LinkIcon,
  CalendarIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  BellIcon,
  SparklesIcon,
  BriefcaseIcon,
  PaperAirplaneIcon,
  CloudArrowUpIcon,
} from '@heroicons/react/24/outline';
import { mockUser } from '../../data/mockData';

const Sidebar = ({ activeRole = 'owner' }) => {
  // activeRole will be passed as prop from parent or default to 'owner'

  const ownerMenuItems = [
    { icon: HomeIcon, label: 'Dashboard', path: '/owner/dashboard' },
    { icon: MegaphoneIcon, label: 'Campaigns', path: '/owner/campaigns' },
    { icon: PlusCircleIcon, label: 'Create Campaign', path: '/owner/campaigns/create' },
    { icon: EnvelopeIcon, label: 'Invitations', path: '/owner/invitations' },
    { icon: DocumentCheckIcon, label: 'Applications', path: '/owner/applications' },
    { icon: UsersIcon, label: 'Creators', path: '/owner/creators' },
    { icon: LinkIcon, label: 'Channels', path: '/owner/channels' },
    { icon: CalendarIcon, label: 'Content Calendar', path: '/owner/calendar' },
    { icon: ChartBarIcon, label: 'Analytics', path: '/owner/analytics' },
    { icon: ChatBubbleLeftRightIcon, label: 'Messages', path: '/messages' },
    { icon: BellIcon, label: 'Notifications', path: '/notifications' },
  ];

  const influencerMenuItems = [
    { icon: HomeIcon, label: 'Dashboard', path: '/influencer/dashboard' },
    { icon: SparklesIcon, label: 'Discover Campaigns', path: '/influencer/discover' },
    { icon: DocumentCheckIcon, label: 'My Applications', path: '/influencer/applications' },
    { icon: BriefcaseIcon, label: 'Offers', path: '/influencer/offers' },
    { icon: CloudArrowUpIcon, label: 'Submissions', path: '/influencer/submissions' },
    { icon: LinkIcon, label: 'Channels', path: '/influencer/channels' },
    { icon: CalendarIcon, label: 'Content Calendar', path: '/influencer/calendar' },
    { icon: ChartBarIcon, label: 'Analytics', path: '/influencer/analytics' },
    { icon: ChatBubbleLeftRightIcon, label: 'Messages', path: '/messages' },
    { icon: BellIcon, label: 'Notifications', path: '/notifications' },
  ];

  const menuItems = activeRole === 'owner' ? ownerMenuItems : influencerMenuItems;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 pt-20 backdrop-blur-lg bg-gradient-to-b from-black/70 via-[#1a0f0a]/70 to-[#2a1510]/70 border-r border-[#ff6b35]/20 overflow-y-auto">
      <nav className="px-4 py-6">
        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                    isActive
                      ? 'bg-gradient-to-r from-[#ff6b35]/30 to-[#ff8c42]/30 border border-[#ff6b35]/50 shadow-lg shadow-[#ff6b35]/20'
                      : 'hover:bg-white/5 border border-transparent hover:border-[#ff6b35]/20'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      className={`w-5 h-5 ${
                        isActive ? 'text-[#ff6b35]' : 'text-gray-400 group-hover:text-[#ff6b35]'
                      } transition-colors`}
                    />
                    <span
                      className={`text-sm font-medium ${
                        isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'
                      } transition-colors`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;

