import React, { useState } from 'react';

function Sidebar({ conversations, activeConversation, onNewChat, onSelectConversation, onDeleteConversation }) {
  const [isCollapsed, setIsCollapsed] = useState(window.innerWidth < 768);

  // Auto-collapse on mobile
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isCollapsed) {
    return (
      <div className="w-12 bg-gray-900 border-r border-gray-700 flex flex-col items-center py-2 fixed md:relative z-30 h-full">
        <button
          onClick={() => setIsCollapsed(false)}
          className="p-2 hover:bg-gray-800 rounded-lg transition-colors duration-200 mb-3 btn-mobile"
        >
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        
        <button
          onClick={onNewChat}
          className="p-2 hover:bg-gray-800 rounded-lg transition-colors duration-200 group btn-mobile"
        >
          <svg className="w-5 h-5 text-gray-400 group-hover:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Mobile overlay */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden ${isCollapsed ? 'hidden' : 'block'}`}
        onClick={() => setIsCollapsed(true)}
      />
      
      <div className={`w-72 bg-gray-900 border-r border-gray-700 flex flex-col h-full animate-slide-in-left ${
        isCollapsed ? 'hidden' : 'fixed md:relative'
      } z-30 overflow-hidden`}>
        {/* Header */}
        <div className="p-3 border-b border-gray-700 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="assets/logo.svg" alt="Bitra AI" className="w-6 h-6 animate-bounce-gentle" />
              <div>
                <h1 className="text-lg font-bold text-white">Bitra AI</h1>
                <p className="text-xs text-gray-400">Advanced AI Assistant 🚀</p>
              </div>
            </div>
            <button
              onClick={() => setIsCollapsed(true)}
              className="p-1 hover:bg-gray-800 rounded-lg transition-colors duration-200 btn-mobile"
            >
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </div>

        {/* New Chat Button */}
        <div className="p-3 flex-shrink-0">
          <button
            onClick={() => {
              onNewChat();
              if (window.innerWidth < 768) setIsCollapsed(true);
            }}
            className="w-full flex items-center gap-2 px-3 py-3 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 rounded-lg text-white font-medium transition-all duration-200 hover-scale glow-green text-sm btn-mobile"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Chat ✨
          </button>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="px-3 pb-4">
            <h2 className="text-sm font-medium text-gray-400 mb-3 flex items-center gap-2">
              💬 Recent Chats
              <span className="text-xs bg-gray-800 px-2 py-1 rounded-full">{conversations.length}</span>
            </h2>
            
            {conversations.length === 0 ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 mx-auto mb-3 bg-gray-800 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <p className="text-gray-500 text-sm">No conversations yet 😊</p>
                <p className="text-gray-600 text-xs mt-1">Start chatting to see your history!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200 ${
                      activeConversation === conversation.id
                        ? 'bg-gray-800 border border-gray-600 glow-green'
                        : 'hover:bg-gray-800/50'
                    }`}
                    onClick={() => {
                      onSelectConversation(conversation.id);
                      if (window.innerWidth < 768) setIsCollapsed(true);
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-200 truncate">
                        {conversation.title || 'New Conversation'}
                      </h3>
                      <p className="text-xs text-gray-500 truncate">
                        {conversation.preview || 'No messages yet'}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {new Date(conversation.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteConversation(conversation.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-700 rounded transition-all duration-200 btn-mobile"
                    >
                      <svg className="w-4 h-4 text-gray-500 hover:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-700 flex-shrink-0">
          <div className="text-center">
            <p className="text-xs text-gray-500">
              Bitra AI by{' '}
              <span className="text-transparent bg-clip-text animate-gradient font-semibold">
                HamdanDZ
              </span>
            </p>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-500">Online 🟢</span>
              </div>
              <div className="text-xs text-gray-600">
                v2.0.0
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

window.Sidebar = Sidebar;