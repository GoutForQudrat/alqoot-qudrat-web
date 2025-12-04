import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { createChatSession, sendMessageToAi } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Chat } from "@google/genai";

const AiAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'أهلاً بك يا بطل! 👋 أنا مساعدك الذكي من "القوت". كيف يمكنني مساعدتك اليوم في اختبار القدرات؟' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Chat Session on Mount
  useEffect(() => {
    try {
      if (process.env.API_KEY) {
        const session = createChatSession();
        setChatSession(session);
      }
    } catch (e) {
      console.error("Failed to initialize chat", e);
    }
  }, []);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatSession) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const responseText = await sendMessageToAi(chatSession, userMsg);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'عذراً، حدث خطأ في الاتصال. يرجى المحاولة لاحقاً.', isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!process.env.API_KEY) {
    return (
        <section id="ai-assistant" className="py-20 relative bg-dark-bg">
            <div className="max-w-4xl mx-auto px-4 text-center">
                 <div className="glass-card p-8 rounded-3xl border border-primary/20 bg-gradient-to-b from-white/5 to-transparent">
                    <Bot className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">المساعد الذكي غير مفعل</h3>
                    <p className="text-gray-400">يرجى إضافة مفتاح API لتجربة المساعد الذكي.</p>
                 </div>
            </div>
        </section>
    )
  }

  return (
    <section id="ai-assistant" className="py-24 relative bg-dark-bg">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>تجربة حية</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">جرب المساعد الذكي الآن</h2>
          <p className="text-gray-400">اسأل عن أي قاعدة كمي أو لفظي، وسأشرحها لك فوراً</p>
        </div>

        <div className="max-w-4xl mx-auto glass-card rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col h-[600px]">
          
          {/* Chat Header */}
          <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-amber-300 flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-white">مساعد القوت</h4>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="text-xs text-green-500">متصل الآن</span>
                </div>
              </div>
            </div>
            <div className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">تجريبي</div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'model' ? 'bg-primary/20 text-primary' : 'bg-white/10 text-gray-300'}`}>
                  {msg.role === 'model' ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-sm' 
                    : 'bg-white/5 text-gray-200 rounded-tl-sm border border-white/5'
                } ${msg.isError ? 'bg-red-500/10 text-red-200 border-red-500/20' : ''}`}>
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="bg-white/5 rounded-2xl rounded-tl-sm p-4 border border-white/5">
                    <div className="flex gap-2">
                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-0"></span>
                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></span>
                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></span>
                    </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white/5 border-t border-white/10">
            <div className="flex items-center gap-3 bg-dark-bg/50 p-2 rounded-xl border border-white/10 focus-within:border-primary/50 transition-colors">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="اسأل سؤالك هنا... (مثال: اشرح لي قانون فيثاغورس)"
                className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-gray-500 px-3 py-2"
                disabled={isLoading}
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="p-3 bg-primary hover:bg-primary-hover disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center justify-center shadow-lg"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiAssistant;