import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatManagerRef = useRef(null);

  useEffect(() => {
    try {
      // Initialize chat manager immediately with error handling
      chatManagerRef.current = new window.ChatManager(
        "You are Bitra AI, created by HamdanDZ. You are an enthusiastic, intelligent, and helpful AI assistant with emotional responses and comprehensive knowledge."
      );
      
      // Load conversations from localStorage with error handling
      const savedConversations = JSON.parse(localStorage.getItem('bitra-conversations') || '[]');
      setConversations(savedConversations);
      
      if (savedConversations.length > 0) {
        setActiveConversation(savedConversations[0].id);
        setMessages(savedConversations[0].messages || []);
      }
    } catch (error) {
      console.error('Error initializing app:', error);
      // Initialize with empty state if error occurs
      setConversations([]);
      setMessages([]);
    }
  }, []);

  const saveConversations = (updatedConversations) => {
    try {
      localStorage.setItem('bitra-conversations', JSON.stringify(updatedConversations));
    } catch (error) {
      console.error('Error saving conversations:', error);
    }
  };

  const generateConversationTitle = (firstMessage) => {
    if (!firstMessage?.content) return 'New Conversation';
    const content = firstMessage.content.slice(0, 50);
    return content.length > 50 ? content + '...' : content;
  };

  const handleNewChat = () => {
    try {
      const newConversation = {
        id: Date.now().toString(),
        title: 'New Conversation',
        preview: 'No messages yet',
        messages: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const updatedConversations = [newConversation, ...conversations];
      setConversations(updatedConversations);
      setActiveConversation(newConversation.id);
      setMessages([]);
      saveConversations(updatedConversations);

      // Reset chat manager with error handling
      if (window.ChatManager) {
        chatManagerRef.current = new window.ChatManager(
          "You are Bitra AI, created by HamdanDZ. You are an enthusiastic, intelligent, and helpful AI assistant with emotional responses and comprehensive knowledge."
        );
      }
    } catch (error) {
      console.error('Error creating new chat:', error);
    }
  };

  const handleSelectConversation = (conversationId) => {
    try {
      const conversation = conversations.find(c => c.id === conversationId);
      if (conversation) {
        setActiveConversation(conversationId);
        setMessages(conversation.messages || []);
        
        // Rebuild chat manager with conversation history
        if (window.ChatManager) {
          chatManagerRef.current = new window.ChatManager(
            "You are Bitra AI, created by HamdanDZ. You are an enthusiastic, intelligent, and helpful AI assistant with emotional responses and comprehensive knowledge."
          );
          
          // Add conversation history safely
          if (conversation.messages && Array.isArray(conversation.messages)) {
            conversation.messages.forEach(msg => {
              if (msg?.role && msg?.content) {
                chatManagerRef.current.addMessage(msg.role, msg.content);
              }
            });
          }
        }
      }
    } catch (error) {
      console.error('Error selecting conversation:', error);
    }
  };

  const handleDeleteConversation = (conversationId) => {
    try {
      const updatedConversations = conversations.filter(c => c.id !== conversationId);
      setConversations(updatedConversations);
      saveConversations(updatedConversations);

      if (activeConversation === conversationId) {
        if (updatedConversations.length > 0) {
          handleSelectConversation(updatedConversations[0].id);
        } else {
          setActiveConversation(null);
          setMessages([]);
          if (window.ChatManager) {
            chatManagerRef.current = new window.ChatManager(
              "You are Bitra AI, created by HamdanDZ. You are an enthusiastic, intelligent, and helpful AI assistant with emotional responses and comprehensive knowledge."
            );
          }
        }
      }
    } catch (error) {
      console.error('Error deleting conversation:', error);
    }
  };

  const handleSendMessage = async (messageContent) => {
    // Validate input
    if (!messageContent || typeof messageContent !== 'string' || !messageContent.trim()) {
      console.warn('Invalid message content');
      return;
    }

    try {
      const userMessage = { role: 'user', content: messageContent.trim() };
      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);

      // Create or update conversation safely
      let currentConversation = conversations.find(c => c.id === activeConversation);
      
      if (!currentConversation) {
        currentConversation = {
          id: Date.now().toString(),
          title: generateConversationTitle(userMessage),
          preview: messageContent.slice(0, 100),
          messages: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        setActiveConversation(currentConversation.id);
      }

      // Update conversation with error handling
      currentConversation.messages = updatedMessages;
      currentConversation.updatedAt = new Date().toISOString();
      currentConversation.preview = messageContent.slice(0, 100);
      
      if (currentConversation.title === 'New Conversation' && updatedMessages.length === 1) {
        currentConversation.title = generateConversationTitle(userMessage);
      }

      // Update conversations array
      const conversationIndex = conversations.findIndex(c => c.id === currentConversation.id);
      let updatedConversations;
      
      if (conversationIndex >= 0) {
        updatedConversations = [...conversations];
        updatedConversations[conversationIndex] = currentConversation;
      } else {
        updatedConversations = [currentConversation, ...conversations];
      }

      setConversations(updatedConversations);
      saveConversations(updatedConversations);

      // Set typing indicator
      setIsTyping(true);
      
      // Add message to chat manager safely
      if (chatManagerRef.current && chatManagerRef.current.addMessage) {
        chatManagerRef.current.addMessage('user', messageContent);
      }

      try {
        // Get AI response with timeout
        const responsePromise = chatManagerRef.current?.getCharacterResponse();
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Response timeout')), 30000)
        );

        const response = await Promise.race([responsePromise, timeoutPromise]);
        
        if (response && typeof response === 'string') {
          const assistantMessage = { role: 'assistant', content: response };
          const finalMessages = [...updatedMessages, assistantMessage];
          
          setMessages(finalMessages);
          
          // Update conversation with AI response
          currentConversation.messages = finalMessages;
          currentConversation.updatedAt = new Date().toISOString();
          
          const finalConversations = updatedConversations.map(c => 
            c.id === currentConversation.id ? currentConversation : c
          );
          
          setConversations(finalConversations);
          saveConversations(finalConversations);
        } else {
          throw new Error('Invalid response from AI');
        }
        
      } catch (error) {
        console.error('Error getting AI response:', error);
        const errorMessage = { 
          role: 'assistant', 
          content: "I'm sorry, I encountered an error! 😅 Please try again in a moment. 🔄" 
        };
        const errorMessages = [...updatedMessages, errorMessage];
        setMessages(errorMessages);
        
        // Update conversation with error message
        currentConversation.messages = errorMessages;
        const errorConversations = updatedConversations.map(c => 
          c.id === currentConversation.id ? currentConversation : c
        );
        setConversations(errorConversations);
        saveConversations(errorConversations);
      }
    } catch (error) {
      console.error('Error in handleSendMessage:', error);
      // Show error to user
      const errorMessage = { 
        role: 'assistant', 
        content: "Something went wrong! 😅 Please refresh the page and try again. 🔄" 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  // Error boundary fallback
  if (!window.Sidebar || !window.ChatInterface) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mb-4 mx-auto animate-bounce">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-xl text-white mb-2">Loading Bitra AI...</h1>
          <p className="text-gray-400">Please wait while we initialize the components</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex w-full overflow-hidden">
      <window.Sidebar
        conversations={conversations}
        activeConversation={activeConversation}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
      />
      
      <window.ChatInterface
        messages={messages}
        onSendMessage={handleSendMessage}
        isTyping={isTyping}
      />
    </div>
  );
}

// Error boundary for the entire app
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L5.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h1 className="text-xl text-white mb-2">Oops! Something went wrong 😅</h1>
            <p className="text-gray-400 mb-4">Bitra AI encountered an error. Please refresh the page to try again.</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-500 hover:to-blue-500 transition-all duration-200"
            >
              Refresh Page 🔄
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Render with error boundary
const container = document.getElementById('renderDiv');
if (container) {
  const root = createRoot(container);
  root.render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
} else {
  console.error('Could not find renderDiv element');
}