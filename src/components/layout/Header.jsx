import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MagnifyingGlassIcon, 
  BellIcon, 
  ChatBubbleLeftRightIcon,
  ChevronDownIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import useNotificationStore from '../../store/notificationStore';
import useMessageStore from '../../store/messageStore';
import { mockUser, mockNotifications, mockMessages } from '../../data/mockData';
import { useState as useGlobalState } from 'react';

const Header = () => {
  const [activeRole, setActiveRole] = useState('owner'); // 'owner' or 'influencer'
  const user = mockUser;
  const notificationCount = mockNotifications.filter(n => !n.read).length;
  const messageCount = mockMessages.reduce((sum, m) => sum + m.unreadCount, 0);
  
  const isDualRole = user.roles && user.roles.length > 1;
  
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleRoleSwitch = (newRole) => {
    setActiveRole(newRole);
    setShowRoleSwitcher(false);
  };

  const handleLogout = () => {
    console.log('Logout clicked');
    setShowUserMenu(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-gradient-to-r from-black/70 via-[#1a0f0a]/70 to-[#2a1510]/70 border-b border-[#ff6b35]/20">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer"
            >
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#ff6b35] to-[#ffa726] bg-clip-text text-transparent">
                CampaignHub
              </h1>
            </motion.div>
          </div>

          {/* Global Search */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={activeRole === 'owner' ? 'Search campaigns, creators...' : 'Discover campaigns...'}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-[#ff6b35]/20 text-white placeholder-gray-400 focus:outline-none focus:border-[#ff6b35]/50 focus:ring-2 focus:ring-[#ff6b35]/20 transition-all"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <BellIcon className="w-6 h-6 text-white" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ff6b35] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {notificationCount > 9 ? '9+' : notificationCount}
                </span>
              )}
            </motion.button>

            {/* Messages */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <ChatBubbleLeftRightIcon className="w-6 h-6 text-white" />
              {messageCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ff6b35] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {messageCount > 9 ? '9+' : messageCount}
                </span>
              )}
            </motion.button>

            {/* Role Switcher (for dual-role users) */}
            {isDualRole && (
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#ff6b35]/20 to-[#ff8c42]/20 border border-[#ff6b35]/30 hover:border-[#ff6b35]/50 transition-all"
                >
                  <span className="text-white text-sm font-medium">
                    Active: {activeRole === 'owner' ? 'Owner' : 'Influencer'}
                  </span>
                  <ChevronDownIcon className="w-4 h-4 text-white" />
                </motion.button>

                <AnimatePresence>
                  {showRoleSwitcher && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-48 rounded-xl backdrop-blur-lg bg-[#1a1a1a]/90 border border-[#ff6b35]/20 shadow-xl overflow-hidden"
                    >
                      <button
                        onClick={() => handleRoleSwitch(activeRole === 'owner' ? 'influencer' : 'owner')}
                        className="w-full px-4 py-3 text-left text-white hover:bg-[#ff6b35]/20 transition-colors"
                      >
                        Switch to {activeRole === 'owner' ? 'Influencer' : 'Owner'}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* User Menu */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1 rounded-lg hover:bg-white/5 transition-colors"
              >
                <img
                  src={user?.avatar || 'https://via.placeholder.com/40'}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full border-2 border-[#ff6b35]/30"
                />
              </motion.button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-56 rounded-xl backdrop-blur-lg bg-[#1a1a1a]/90 border border-[#ff6b35]/20 shadow-xl overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-white/10">
                      <p className="text-white font-medium">{user?.name}</p>
                      <p className="text-gray-400 text-sm">{user?.email}</p>
                    </div>
                    
                    <button
                      className="w-full px-4 py-3 text-left text-white hover:bg-[#ff6b35]/20 transition-colors flex items-center gap-3"
                    >
                      <UserCircleIcon className="w-5 h-5" />
                      Profile
                    </button>
                    
                    <button
                      className="w-full px-4 py-3 text-left text-white hover:bg-[#ff6b35]/20 transition-colors flex items-center gap-3"
                    >
                      <Cog6ToothIcon className="w-5 h-5" />
                      Settings
                    </button>
                    
                    <button
                      className="w-full px-4 py-3 text-left text-white hover:bg-[#ff6b35]/20 transition-colors flex items-center gap-3"
                    >
                      <QuestionMarkCircleIcon className="w-5 h-5" />
                      Help
                    </button>
                    
                    <div className="border-t border-white/10">
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-3 text-left text-red-400 hover:bg-red-500/20 transition-colors flex items-center gap-3"
                      >
                        <ArrowRightOnRectangleIcon className="w-5 h-5" />
                        Log out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

