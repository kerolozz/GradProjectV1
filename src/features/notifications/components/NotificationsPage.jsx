import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BellIcon,
  EnvelopeIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  ChatBubbleLeftIcon,
  MegaphoneIcon,
} from '@heroicons/react/24/outline';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import { mockNotifications } from '../../../data/mockData';
import { animations } from '../../../config/theme';

const NotificationsPage = () => {
  const [filter, setFilter] = useState('all'); // 'all', 'unread', 'application', 'message', etc.
  const [notifications, setNotifications] = useState(mockNotifications);

  const notificationIcons = {
    application: DocumentCheckIcon,
    offer: BriefcaseIcon,
    approval: CheckCircleIcon,
    payment: CurrencyDollarIcon,
    message: ChatBubbleLeftIcon,
    system: ExclamationTriangleIcon,
    announcement: MegaphoneIcon,
  };

  const notificationColors = {
    application: 'from-blue-500/10',
    offer: 'from-green-500/10',
    approval: 'from-green-500/10',
    payment: 'from-[#ff6b35]/10',
    message: 'from-purple-500/10',
    system: 'from-yellow-500/10',
    announcement: 'from-red-500/10',
  };

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notif.read;
    return notif.type === filter;
  });

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
              <BellIcon className="w-10 h-10" />
              Notifications
            </h1>
            <p className="text-gray-400">Stay updated with your campaigns and messages</p>
          </div>
          <Button variant="secondary" onClick={markAllAsRead}>
            Mark All as Read
          </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={animations.fadeInUp}
        className="mb-6"
      >
        <Card>
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: 'All', icon: BellIcon },
              { key: 'unread', label: 'Unread', icon: EnvelopeIcon },
              { key: 'application', label: 'Applications', icon: null },
              { key: 'offer', label: 'Offers', icon: null },
              { key: 'approval', label: 'Approvals', icon: CheckCircleIcon },
              { key: 'message', label: 'Messages', icon: ChatBubbleLeftIcon },
              { key: 'system', label: 'System', icon: ExclamationTriangleIcon },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                  filter === key
                    ? 'bg-gradient-to-r from-[#ff6b35] to-[#ff8c42] text-white shadow-lg shadow-[#ff6b35]/20'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {label}
              </button>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Notifications List */}
      <motion.div
        variants={animations.staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {filteredNotifications.map((notification, index) => {
          const NotifIcon = notificationIcons[notification.type] || BellIcon;
          
          return (
            <motion.div
              key={notification.id}
              variants={animations.fadeInUp}
              transition={{ delay: index * 0.05 }}
            >
              <Card 
                hoverable
                className={`transition-all ${!notification.read ? 'border-l-4 border-l-[#ff6b35]' : ''}`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${notificationColors[notification.type]} to-transparent flex-shrink-0`}>
                    <NotifIcon className="w-6 h-6 text-[#ff6b35]" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex-1">
                        <h3 className={`font-semibold mb-1 ${notification.read ? 'text-gray-300' : 'text-white'}`}>
                          {notification.title}
                        </h3>
                        <p className={`text-sm ${notification.read ? 'text-gray-500' : 'text-gray-400'}`}>
                          {notification.description}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 rounded-full bg-[#ff6b35] flex-shrink-0 mt-2" />
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-gray-500">{notification.timestamp}</span>
                      <div className="flex items-center gap-2">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="text-xs text-[#ff6b35] hover:text-[#ff8c42] font-medium transition-colors"
                          >
                            Mark as Read
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="text-xs text-gray-500 hover:text-red-400 font-medium transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Empty State */}
      {filteredNotifications.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <Card>
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
              <BellIcon className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No notifications</h3>
            <p className="text-gray-400">You're all caught up!</p>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

// Missing imports that need to be added
import { 
  DocumentCheckIcon, 
  BriefcaseIcon,
  CurrencyDollarIcon 
} from '@heroicons/react/24/outline';

export default NotificationsPage;

