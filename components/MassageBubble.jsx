import React from 'react';

function MessageBubble({ message, isUser, isTyping = false }) {
  const CodeBlock = window.CodeBlock;

  const renderMessageContent = (content) => {
    // Split content by code blocks
    const parts = content.split(/(```[\s\S]*?```)/);
    
    return parts.map((part, index) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        // Extract language and code
        const lines = part.slice(3, -3).split('\n');
        const language = lines[0] || 'javascript';
        const code = lines.slice(1).join('\n');
        
        return (
          <CodeBlock 
            key={index} 
            code={code} 
            language={language} 
          />
        );
      } else {
        // Regular text with inline code and emojis
        const textParts = part.split(/(`[^`]+`)/);
        return (
          <div key={index} className="whitespace-pre-wrap break-words">
            {textParts.map((textPart, textIndex) => {
              if (textPart.startsWith('`') && textPart.endsWith('`')) {
                return (
                  <code 
                    key={textIndex} 
                    className="bg-gray-800 text-green-400 px-1.5 py-0.5 rounded text-sm font-mono"
                  >
                    {textPart.slice(1, -1)}
                  </code>
                );
              }
              return <span key={textIndex}>{textPart}</span>;
            })}
          </div>
        );
      }
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3 sm:mb-4 animate-fade-in-up w-full`}>
      <div className={`flex gap-2 sm:gap-3 max-w-[90%] sm:max-w-[85%] md:max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${
          isUser 
            ? 'bg-gradient-to-r from-blue-500 to-purple-600' 
            : 'bg-gradient-to-r from-green-500 to-blue-500 animate-bounce-gentle'
        }`}>
          {isUser ? (
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          ) : (
            <img src="assets/logo.svg" alt="Bitra AI" className="w-3 h-3 sm:w-4 sm:h-4" />
          )}
        </div>

        {/* Message Content */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} flex-1 min-w-0`}>
          <div className={`px-3 py-2 sm:px-4 sm:py-3 rounded-2xl text-sm sm:text-base break-words ${
            isUser 
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white animate-slide-in-right' 
              : 'glass-effect text-gray-100 animate-slide-in-left hover-glow'
          } ${isTyping ? 'animate-pulse-soft' : ''}`}>
            {isTyping ? (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <span className="ml-2 text-gray-400 text-sm">Bitra is thinking...</span>
              </div>
            ) : (
              <div className="overflow-hidden w-full">
                {renderMessageContent(message.content)}
              </div>
            )}
          </div>
          
          {/* Timestamp */}
          <div className={`text-xs text-gray-500 mt-1 px-1 ${isUser ? 'text-right' : 'text-left'}`}>
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
}

window.MessageBubble = MessageBubble;