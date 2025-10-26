import React, { useState, useRef, useEffect } from 'react';

function ChatInterface({ messages, onSendMessage, isTyping }) {
  const MessageBubble = window.MessageBubble;
  const [inputMessage, setInputMessage] = useState('');
  const [suggestions] = useState([
    "🚀 Write a React component",
    "🐍 Debug Python function",
    "🗃️ Optimize SQL query",
    "🌐 Create REST API",
    "🧠 Explain ML concepts",
    "📱 Responsive design tips",
    "🔍 Latest JS trends",
    "💡 Quantum computing"
  ]);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputMessage.trim() || isTyping) return;

    onSendMessage(inputMessage);
    setInputMessage('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInputChange = (e) => {
    setInputMessage(e.target.value);
    
    // Auto-resize textarea
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 150) + 'px';
  };

  const handleSuggestionClick = (suggestion) => {
    // Remove emoji from suggestion for cleaner input
    const cleanSuggestion = suggestion.replace(/^[^\s]+ /, '');
    setInputMessage(cleanSuggestion);
    textareaRef.current?.focus();
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-gray-950 w-full overflow-hidden">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="w-full px-2 py-3 sm:px-4 md:px-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-full text-center max-w-full">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 animate-fade-in-up glow-green animate-bounce-gentle">
                <img src="assets/logo.svg" alt="Bitra AI" className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              
              <h1 className="text-xl sm:text-2xl md:text-4xl font-bold text-white mb-3 sm:mb-4 animate-fade-in-up px-2">
                Welcome to{' '}
                <span className="text-transparent bg-clip-text animate-gradient">
                  Bitra AI
                </span>{' '}
                <span className="emoji-bounce">🚀</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-6 sm:mb-8 animate-fade-in-up px-4">
                Your intelligent AI companion! <span className="emoji-bounce">😊</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 w-full max-w-2xl px-4">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="p-3 bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-gray-600 rounded-lg text-left transition-all duration-200 hover-scale glass-effect group text-sm btn-mobile"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-md flex items-center justify-center flex-shrink-0 group-hover:glow-green">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <span className="text-gray-200 font-medium text-sm">{suggestion}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-gray-500 px-4">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                  <span>🤖 AI-powered</span>
                </div>
                <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
                  <span>💻 Code generation</span>
                </div>
                <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse"></div>
                  <span>🔍 Information search</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-4xl mx-auto">
              {messages.map((message, index) => (
                <MessageBubble
                  key={index}
                  message={message}
                  isUser={message.role === 'user'}
                />
              ))}
              
              {isTyping && (
                <MessageBubble
                  message={{ content: '' }}
                  isUser={false}
                  isTyping={true}
                />
              )}
              
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-700 bg-gray-900 safe-area-bottom">
        <div className="w-full px-3 py-3 sm:px-4 sm:py-4">
          <div className="flex gap-2 items-end max-w-4xl mx-auto">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={inputMessage}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything! 💭"
                className="w-full p-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 min-h-[48px] max-h-[150px] text-base"
                rows={1}
                disabled={isTyping}
                style={{ fontSize: '16px' }} // Prevents zoom on iOS
              />
              
              {/* Character count */}
              <div className="absolute bottom-2 right-2 text-xs text-gray-500">
                {inputMessage.length}/2000
              </div>
            </div>
            
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              className="p-3 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 disabled:from-gray-700 disabled:to-gray-700 rounded-xl text-white transition-all duration-200 disabled:cursor-not-allowed hover-scale glow-green disabled:opacity-50 btn-mobile"
            >
              {isTyping ? (
                <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
            </button>
          </div>
          
          <div className="flex justify-center mt-3">
            <p className="text-xs text-gray-500 text-center px-2">
              <span className="emoji-bounce">🤖</span> Bitra AI can make mistakes. Please verify important information.
              <br className="sm:hidden" />
              <span className="sm:ml-2">
                Made with <span className="text-red-500 animate-pulse">❤️</span> by <strong>HamdanDZ</strong>
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

window.ChatInterface = ChatInterface;