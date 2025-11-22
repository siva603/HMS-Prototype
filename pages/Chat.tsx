import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User } from 'lucide-react';
import Card from '../components/ui/Card';
import { ChatMessage, Role } from '../types';
import { useAuthStore } from '../stores/authStore';

const Chat: React.FC = () => {
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', senderId: 'd1', senderRole: 'Doctor', text: 'Hello, how are you feeling today?', timestamp: Date.now() - 100000 },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: user?.id || 'guest',
      senderRole: user?.role || 'Patient',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');

    // Simulate reply
    setIsTyping(true);
    setTimeout(() => {
      const reply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        senderId: 'system',
        senderRole: user?.role === 'Doctor' ? 'Patient' : 'Doctor',
        text: "I've received your message. Let me check the details and get back to you shortly.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, reply]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="h-[calc(100vh-8rem)]"
    >
      <Card className="h-full flex flex-col p-0" noPadding>
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-white/50 dark:bg-dark-card/50">
          <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center">
            <User size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-white">{user?.role === 'Doctor' ? 'Patient Chat' : 'Dr. Support'}</h3>
            <p className="text-xs text-green-500 font-medium flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Online
            </p>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-900/50">
          {messages.map((msg) => {
            const isMe = msg.senderRole === user?.role;
            return (
              <motion.div 
                key={msg.id}
                {...({
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 }
                } as any)}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`
                    max-w-[70%] px-4 py-3 rounded-2xl text-sm shadow-sm
                    ${isMe 
                      ? 'bg-primary-500 text-white rounded-br-none' 
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-bl-none border border-slate-100 dark:border-slate-700'}
                  `}
                >
                  {msg.text}
                  <div className={`text-[10px] mt-1 opacity-70 ${isMe ? 'text-white' : 'text-slate-400'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </motion.div>
            );
          })}
          
          {isTyping && (
            <motion.div 
              {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
              className="flex justify-start"
            >
              <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-2xl rounded-bl-none border border-slate-100 dark:border-slate-700">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white dark:bg-dark-card border-t border-slate-100 dark:border-slate-800">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-3 focus:ring-2 ring-primary-500 outline-none text-slate-700 dark:text-white transition-all"
            />
            <button 
              type="submit"
              disabled={!input.trim()}
              className="p-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </Card>
    </motion.div>
  );
};

export default Chat;