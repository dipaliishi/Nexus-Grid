import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Bot, User } from 'lucide-react';
import { useAllStreamRecords } from '../../context/stream/StreamContext';
import { formatCurrencyCompact } from '../../utils/formatters';
import styles from './CopilotPanel.module.css';

interface Message {
  id: string;
  role: 'system' | 'user' | 'assistant';
  content: string | React.ReactNode;
}

export function CopilotPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const records = useAllStreamRecords();
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I am your Organic Intelligence Copilot. How can I help you analyze the telemetry stream today?'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      let response: React.ReactNode = "I'm analyzing the stream...";

      const lowerInput = (userMessage.content as string).toString().toLowerCase();
      
      if (lowerInput.includes('savings') || lowerInput.includes('roi')) {
        const totalSavings = records.reduce((sum, r) => sum + ((r as any).cost_savings_usd || 0), 0);
        response = (
          <div className={styles.insightCard}>
            <h4>Financial Insight</h4>
            <p>Based on the {records.length} observed projects, the total realized savings currently stand at <strong>{formatCurrencyCompact(totalSavings)}</strong>.</p>
          </div>
        );
      } else if (lowerInput.includes('alert') || lowerInput.includes('critical')) {
        const failed = records.filter(r => (r.project_status || '').toLowerCase() === 'failed');
        response = `I found ${failed.length} failed projects in the current dataset. You may want to check the Automation view for details on the specific nodes.`;
      } else if (lowerInput.includes('summary')) {
        response = `We have discovered ${records.length} unique projects so far. The system is operating normally.`;
      } else {
        response = "I can help summarize savings, explain metrics, or find critical alerts based on the local telemetry dataset.";
      }

      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: response }]);
    }, 600);
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <motion.button 
          className={styles.fab}
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          <Sparkles size={24} />
        </motion.button>
      )}

      {/* Side Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside 
            className={styles.panel}
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className={styles.header}>
              <div className={styles.headerLeft}>
                <Sparkles size={18} className={styles.headerIcon} />
                <h3>Copilot</h3>
              </div>
              <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <div className={styles.messageList}>
              {messages.map(msg => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`${styles.messageWrapper} ${styles[msg.role]}`}
                >
                  <div className={styles.avatar}>
                    {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div className={styles.bubble}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className={styles.quickActions}>
              <button onClick={() => setInput('Summarize total savings')}>Summarize Savings</button>
              <button onClick={() => setInput('Any critical alerts?')}>Find Alerts</button>
            </div>

            <div className={styles.inputArea}>
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask about your automation data..." 
              />
              <button onClick={handleSend} disabled={!input.trim()}>
                <Send size={16} />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
