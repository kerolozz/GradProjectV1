import { create } from 'zustand';

const useMessageStore = create((set, get) => ({
  // State
  conversations: [],
  activeConversation: null,
  unreadCount: 0,
  
  // Actions
  setConversations: (conversations) => {
    const unread = conversations.reduce((count, conv) => count + (conv.unreadCount || 0), 0);
    set({ 
      conversations,
      unreadCount: unread,
    });
  },
  
  addMessage: (conversationId, message) => {
    set((state) => ({
      conversations: state.conversations.map(conv => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            messages: [...(conv.messages || []), message],
            lastMessage: message,
            unreadCount: conv.unreadCount + 1,
          };
        }
        return conv;
      }),
      unreadCount: state.unreadCount + 1,
    }));
  },
  
  setActiveConversation: (conversationId) => {
    const conversation = get().conversations.find(c => c.id === conversationId);
    set({ activeConversation: conversation });
    
    // Mark as read
    if (conversation && conversation.unreadCount > 0) {
      get().markConversationAsRead(conversationId);
    }
  },
  
  markConversationAsRead: (conversationId) => {
    set((state) => {
      const conversation = state.conversations.find(c => c.id === conversationId);
      const unreadInConv = conversation?.unreadCount || 0;
      
      return {
        conversations: state.conversations.map(conv =>
          conv.id === conversationId 
            ? { ...conv, unreadCount: 0 }
            : conv
        ),
        unreadCount: Math.max(0, state.unreadCount - unreadInConv),
      };
    });
  },
  
  createConversation: (conversation) => {
    set((state) => ({
      conversations: [conversation, ...state.conversations],
    }));
  },
}));

export default useMessageStore;

