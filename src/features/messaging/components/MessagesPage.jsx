import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChatBubbleLeftRightIcon,
  MagnifyingGlassIcon,
  PaperAirplaneIcon,
  PaperClipIcon,
  FaceSmileIcon,
} from '@heroicons/react/24/outline';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';
import Button from '../../../components/common/Button';
import { mockMessages, mockInfluencers } from '../../../data/mockData';
import { animations } from '../../../config/theme';

const MessagesPage = () => {
  const [selectedConversation, setSelectedConversation] = useState(mockMessages[0]);
  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const mockConversationMessages = [
    {
      id: 1,
      sender: 'other',
      text: "Hi! I'm interested in your Summer Fashion campaign. Can you share more details?",
      timestamp: '10:30 AM',
      avatar: selectedConversation?.participant.avatar,
    },
    {
      id: 2,
      sender: 'me',
      text: "Of course! The campaign runs from June 1st to August 31st. We're looking for fashion influencers to showcase our new summer collection.",
      timestamp: '10:32 AM',
    },
    {
      id: 3,
      sender: 'other',
      text: "That sounds great! What are the deliverables?",
      timestamp: '10:33 AM',
      avatar: selectedConversation?.participant.avatar,
    },
    {
      id: 4,
      sender: 'me',
      text: "We need 3 Instagram posts and 5 Instagram stories over the campaign period. All content needs to align with our brand guidelines.",
      timestamp: '10:35 AM',
    },
    {
      id: 5,
      sender: 'other',
      text: "Perfect! And what's the compensation?",
      timestamp: '10:36 AM',
      avatar: selectedConversation?.participant.avatar,
    },
    {
      id: 6,
      sender: 'me',
      text: "We're offering $2,500 for the full campaign, plus you get to keep all the products. Does that work for you?",
      timestamp: '10:38 AM',
    },
    {
      id: 7,
      sender: 'other',
      text: "Thanks for the opportunity! When do we start?",
      timestamp: '10:40 AM',
      avatar: selectedConversation?.participant.avatar,
    },
  ];

  const filteredConversations = mockMessages.filter(conv =>
    conv.participant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageText.trim()) {
      console.log('Sending:', messageText);
      setMessageText('');
    }
  };

  return (
    <div className="h-screen flex flex-col p-8">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={animations.fadeInUp}
        className="mb-6"
      >
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <ChatBubbleLeftRightIcon className="w-10 h-10" />
          Messages
        </h1>
        <p className="text-gray-400">Communicate with campaign partners</p>
      </motion.div>

      {/* Messages Container */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={animations.fadeInUp}
        className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden"
      >
        {/* Conversations List */}
        <Card noPadding className="flex flex-col overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-white/10">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/5 border border-[#ff6b35]/20 text-white placeholder-gray-400 focus:outline-none focus:border-[#ff6b35]/50 transition-all text-sm"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation, index) => (
              <motion.div
                key={conversation.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedConversation(conversation)}
                className={`p-4 border-b border-white/5 cursor-pointer transition-all ${
                  selectedConversation?.id === conversation.id
                    ? 'bg-gradient-to-r from-[#ff6b35]/20 to-transparent border-l-4 border-l-[#ff6b35]'
                    : 'hover:bg-white/5'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative flex-shrink-0">
                    <img
                      src={conversation.participant.avatar}
                      alt={conversation.participant.name}
                      className="w-12 h-12 rounded-full border-2 border-[#ff6b35]/30"
                    />
                    {conversation.unreadCount > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#ff6b35] rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-white">
                          {conversation.unreadCount}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-semibold text-white truncate">
                        {conversation.participant.name}
                      </h3>
                      <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                        {conversation.timestamp}
                      </span>
                    </div>
                    {conversation.campaign && (
                      <Badge variant="primary" className="text-xs mb-1">
                        {conversation.campaign.name}
                      </Badge>
                    )}
                    <p className="text-sm text-gray-400 truncate">
                      {conversation.lastMessage}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Chat Area */}
        <Card noPadding className="lg:col-span-2 flex flex-col overflow-hidden">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedConversation.participant.avatar}
                    alt={selectedConversation.participant.name}
                    className="w-10 h-10 rounded-full border-2 border-[#ff6b35]/30"
                  />
                  <div>
                    <h3 className="font-semibold text-white">
                      {selectedConversation.participant.name}
                    </h3>
                    {selectedConversation.campaign && (
                      <p className="text-xs text-gray-400">
                        {selectedConversation.campaign.name}
                      </p>
                    )}
                  </div>
                </div>
                <Button variant="secondary" size="sm">
                  View Profile
                </Button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {mockConversationMessages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex gap-2 max-w-[70%] ${message.sender === 'me' ? 'flex-row-reverse' : ''}`}>
                      {message.sender === 'other' && (
                        <img
                          src={message.avatar}
                          alt="Avatar"
                          className="w-8 h-8 rounded-full flex-shrink-0"
                        />
                      )}
                      <div>
                        <div className={`px-4 py-3 rounded-2xl ${
                          message.sender === 'me'
                            ? 'bg-gradient-to-r from-[#ff6b35] to-[#ff8c42] text-white'
                            : 'bg-white/10 text-white'
                        }`}>
                          <p className="text-sm">{message.text}</p>
                        </div>
                        <p className={`text-xs text-gray-500 mt-1 ${message.sender === 'me' ? 'text-right' : ''}`}>
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-white/10">
                <div className="flex items-end gap-2">
                  <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
                    <PaperClipIcon className="w-6 h-6 text-gray-400 hover:text-[#ff6b35]" />
                  </button>
                  <div className="flex-1 relative">
                    <textarea
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder="Type a message..."
                      rows="1"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-[#ff6b35]/20 text-white placeholder-gray-400 focus:outline-none focus:border-[#ff6b35]/50 focus:ring-2 focus:ring-[#ff6b35]/20 transition-all resize-none"
                    />
                  </div>
                  <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
                    <FaceSmileIcon className="w-6 h-6 text-gray-400 hover:text-[#ff6b35]" />
                  </button>
                  <Button
                    variant="primary"
                    icon={PaperAirplaneIcon}
                    iconPosition="right"
                    onClick={handleSendMessage}
                    disabled={!messageText.trim()}
                  >
                    Send
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <ChatBubbleLeftRightIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-400">Select a conversation</h3>
                <p className="text-gray-500">Choose a conversation to start messaging</p>
              </div>
            </div>
          )}
        </Card>
      </motion.div>
    </div>
  );
};

export default MessagesPage;

