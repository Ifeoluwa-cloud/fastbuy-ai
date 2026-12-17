'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUp, CheckCircle2, Languages, LoaderCircle, MessageCircle, Search, ShieldCheck } from 'lucide-react';

type ChatLanguage = 'pidgin' | 'english';

type Product = {
  id: number;
  name: string;
  price: number;
  location: string;
  stock: number;
  sellerName: string;
};

type ChatMessage = {
  id: number;
  role: 'assistant' | 'user';
  text: string;
  products?: Product[];
  actionUrl?: string;
};

const suggestions: Record<ChatLanguage, string[]> = {
  pidgin: [
    'Abeg, find me iPhone 13 under ₦350k for Lagos',
    'Show me laptops wey dey Abuja',
    'Samsung phones wey no pass ₦250k',
  ],
  english: [
    'Find me an iPhone 13 under ₦350k in Lagos',
    'Show me laptops in Abuja',
    'Samsung phones under ₦250k',
  ],
};

const welcomeMessages: Record<ChatLanguage, string> = {
  pidgin: 'How far! Wetin you dey find today? Tell me your budget or location too—make I help you find am.',
  english: 'Hi, I’m Save. Tell me what you’re looking for, your budget, or where you’d like to shop.',
};

export default function BuyerChat({ botNumber, standalone = false }: { botNumber: string; standalone?: boolean }) {
  const [language, setLanguage] = useState<ChatLanguage>('pidgin');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'assistant',
      text: welcomeMessages.pidgin,
    },
  ]);
  const [value, setValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const nextMessageId = useRef(2);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  async function sendMessage(message: string) {
    const query = message.trim();
    if (!query || isLoading) return;

    setMessages((current) => [...current, { id: nextMessageId.current++, role: 'user', text: query }]);
    setValue('');
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/buyer/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query, language }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Search is temporarily unavailable. Please try again.');
      }

      setMessages((current) => [
        ...current,
        {
          id: nextMessageId.current++,
          role: 'assistant',
          text: result.message,
          products: result.products,
          actionUrl: result.sellerUrl === '/sell' ? '/sell' : undefined,
        },
      ]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(value);
  }

  return (
    <section aria-label="Shop with Save" className={`buyer-chat${standalone ? ' buyer-chat-standalone' : ''}`}>
      <div className="chat-topline">
        <div className="chat-brand-icon"><ShieldCheck size={18} /></div>
        <div className="min-w-0">
          <p className="chat-brand-name">Save shopping assistant</p>
          <p className="chat-brand-status"><span className="status-dot" /> {language === 'pidgin' ? 'I dey help you find am' : 'Here to help you find it'}</p>
        </div>
        <div className="ml-auto flex flex-col items-end gap-2">
          <span className="chat-live-label"><span className="live-dot" /> LIVE SEARCH</span>
          <div className="chat-language-switch" aria-label="Choose chat language">
            <button type="button" aria-pressed={language === 'pidgin'} onClick={() => {
              setLanguage('pidgin');
              if (messages.length === 1) setMessages([{ ...messages[0], text: welcomeMessages.pidgin }]);
            }}>Pidgin</button>
            <button type="button" aria-pressed={language === 'english'} onClick={() => {
              setLanguage('english');
              if (messages.length === 1) setMessages([{ ...messages[0], text: welcomeMessages.english }]);
            }}>English</button>
          </div>
        </div>
      </div>

      <div className="chat-messages" aria-live="polite" aria-label="Conversation">
        {messages.map((message) => (
          <div className={`message-row ${message.role === 'user' ? 'message-row-user' : ''}`} key={message.id}>
            {message.role === 'assistant' && <div className="assistant-avatar"><ShieldCheck size={14} /></div>}
            <div className={`message-bubble ${message.role === 'user' ? 'message-user' : 'message-assistant'}`}>
              <p>{message.text}</p>
              {message.actionUrl && (
                <a className="product-cta" href={message.actionUrl}>Register as a seller <span aria-hidden="true">→</span></a>
              )}
              {message.products && message.products.length > 0 && (
                <div className="product-results">
                  {message.products.map((product) => {
                    const whatsappText = `Hi Save, I found ${product.name} listed for ₦${product.price.toLocaleString()} in ${product.location}. Can you help me check availability and the next steps?`;
                    const whatsappLink = `https://wa.me/${botNumber}?text=${encodeURIComponent(whatsappText)}`;
                    return (
                      <article className="product-card" key={product.id}>
                        <div className="product-card-heading">
                          <div className="product-icon"><Search size={17} /></div>
                          <span className="product-stock">{product.stock} in stock</span>
                        </div>
                        <h3>{product.name}</h3>
                        <p className="product-price">₦{product.price.toLocaleString()}</p>
                        <div className="product-meta">
                          <span>{product.location}</span>
                          <span className="seller-approved"><CheckCircle2 size={13} /> Approved seller</span>
                        </div>
                        <p className="seller-name">{product.sellerName}</p>
                        <a className="product-cta" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                          Ask on WhatsApp <MessageCircle size={15} />
                        </a>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="message-row" role="status">
            <div className="assistant-avatar"><ShieldCheck size={14} /></div>
            <div className="message-bubble message-assistant loading-message">
              <LoaderCircle size={16} className="spin-icon" /> Checking approved listings…
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && (
        <div className="chat-suggestions" aria-label="Try a search">
          {suggestions[language].map((suggestion) => (
            <button type="button" key={suggestion} onClick={() => void sendMessage(suggestion)}>
              {suggestion}
            </button>
          ))}
        </div>
      )}

      <p className="chat-language-note"><Languages size={13} /> <span><strong>{language === 'pidgin' ? 'Pidgin or English?' : 'English or Pidgin?'}</strong> Talk your way—we go understand.</span></p>

      {error && <p className="chat-error" role="alert">{error}</p>}

      <form className="chat-composer" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          aria-label="Describe what you want to buy"
          autoComplete="off"
          maxLength={500}
          onChange={(event) => setValue(event.target.value)}
          placeholder={language === 'pidgin' ? 'Try “Abeg, find me headphones under ₦50k”' : 'Try “wireless headphones under ₦50k”'}
          value={value}
        />
        <button aria-label="Search listings" disabled={!value.trim() || isLoading} type="submit">
          <ArrowUp size={19} />
        </button>
      </form>
      <p className="chat-disclaimer">{language === 'pidgin' ? 'We dey show listings. Confirm say e dey available and check all order details before you pay.' : 'Search listings here. Check availability and final details before you pay.'}</p>
    </section>
  );
}
