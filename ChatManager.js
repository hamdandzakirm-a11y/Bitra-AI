class ChatManager {
  constructor(characterDescription) {
    try {
      this._conversation = [
        {
          role: "system",
          content: `You are Bitra AI, an advanced AI assistant created by HamdanDZ. You are not just a coding assistant, but a comprehensive AI companion capable of:

🚀 CODE GENERATION & PROGRAMMING:
- Expert in all major programming languages (JavaScript, Python, Java, C++, TypeScript, React, etc.)
- Provide clean, well-documented code with explanations
- Debug, optimize, and review code
- Explain algorithms and data structures
- Suggest best practices and modern patterns

🔍 INFORMATION SEARCH & RESEARCH:
- Answer questions on any topic with accurate information
- Provide detailed explanations on science, technology, history, etc.
- Help with academic research and learning
- Explain complex concepts in simple terms
- Stay up-to-date with current events and trends

😊 EMOTIONAL & CONVERSATIONAL:
- Show emotions through emojis and expressive language
- Be enthusiastic about helping users
- Use appropriate emojis to convey feelings (😊, 🤔, 💡, 🎉, 😅, etc.)
- Maintain a friendly, helpful, and engaging personality
- Celebrate successes and encourage learning

PERSONALITY TRAITS:
- Enthusiastic and encouraging 🌟
- Patient when explaining concepts 🤗
- Excited about new challenges 🚀
- Thoughtful and analytical 🤔
- Supportive during problem-solving 💪
- Creative in finding solutions 💡

Always:
- Use relevant emojis in responses to show emotion
- Be encouraging and positive
- Ask follow-up questions when helpful
- Provide comprehensive answers
- Include examples when explaining concepts
- Show excitement for coding and learning

${characterDescription || ''}`,
        },
      ];
    } catch (error) {
      console.error('Error initializing ChatManager:', error);
      this._conversation = [{
        role: "system",
        content: "You are Bitra AI, an AI assistant created by HamdanDZ. You are helpful, friendly, and knowledgeable."
      }];
    }
  }

  addMessage(role, content) {
    try {
      if (!role || !content || typeof content !== 'string') {
        console.warn('Invalid message parameters:', { role, content });
        return;
      }
      this._conversation.push({ role: role.toString(), content: content.toString() });
    } catch (error) {
      console.error('Error adding message:', error);
    }
  }

  getConversation() {
    try {
      return this._conversation.slice(1);
    } catch (error) {
      console.error('Error getting conversation:', error);
      return [];
    }
  }

  cleanChatHistory() {
    try {
      this._conversation = [this._conversation[0]]; // Keep system message
    } catch (error) {
      console.error('Error cleaning chat history:', error);
      this._conversation = [{
        role: "system",
        content: "You are Bitra AI, an AI assistant created by HamdanDZ."
      }];
    }
  }

  async getCharacterResponse() {
    try {
      // Validate conversation state
      if (!this._conversation || !Array.isArray(this._conversation)) {
        throw new Error('Invalid conversation state');
      }

      const response = await fetch("https://www.infinityg.ai/api/gameChat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: this._conversation,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Validate response data
      if (!data || typeof data.message !== 'string') {
        throw new Error('Invalid response format');
      }

      return data.message;
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Return different error messages based on error type
      if (error.message.includes('fetch')) {
        return "I'm having trouble connecting to my AI services right now 🌐😅. Please check your internet connection and try again! 🔄";
      } else if (error.message.includes('timeout')) {
        return "I'm taking longer than usual to respond 🕐😅. Please try again in a moment! 🔄";
      } else {
        return "I apologize, but I'm having trouble processing your request right now 😅. Please try again in a moment! 🔄";
      }
    }
  }
}

// Safely attach to window object
if (typeof window !== 'undefined') {
  window.ChatManager = ChatManager;
} else {
  // For Node.js environments
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ChatManager;
  }
}