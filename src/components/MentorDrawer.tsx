import React, { useState } from 'react';
import { X, Send, Bot, User } from 'lucide-react';
import type { MentorMessage } from '../types';

interface MentorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentSentence?: string;
}

export const MentorDrawer: React.FC<MentorDrawerProps> = ({
  isOpen,
  onClose,
  currentSentence
}) => {
  const [messages, setMessages] = useState<MentorMessage[]>([
    {
      id: '1',
      sender: 'mentor',
      text: 'Hallo! I am your AI German Tutor & Mentor. Ask me any questions about German grammar, sentence structures, cases, or vocabulary!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    const userMsg: MentorMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');

    setTimeout(() => {
      let replyText = "";
      const lower = text.toLowerCase();

      if (lower.includes("explain") || lower.includes("grammar")) {
        replyText = "In German grammar, word order relies on the V2 rule in main clauses (verb is always in 2nd position). Subordinate clauses push verbs to the end! Which specific word or case would you like to analyze?";
      } else if (lower.includes("case") || lower.includes("accusative") || lower.includes("dative")) {
        replyText = "German has 4 cases:\n• Nominative (Subject)\n• Accusative (Direct object - 'wen/was')\n• Dative (Indirect object - 'wem')\n• Genitive (Possession - 'wessen')\nPrepositions like 'mit', 'bei', 'nach' always demand the Dative case!";
      } else if (lower.includes("verb") || lower.includes("tense")) {
        replyText = "German past tenses: 'Präteritum' is common in written stories (e.g., 'ging', 'sagte', 'war'), whereas 'Perfekt' ('habe gemacht', 'ist gegangen') is preferred in spoken dialogue!";
      } else {
        replyText = `Great question! Learning German sentence patterns takes practice. ${
          currentSentence ? `In your current sentence: "${currentSentence}", notice how the subject and verb agree.` : "Keep reading stories and saving vocabulary to boost retention!"
        }`;
      }

      const mentorMsg: MentorMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'mentor',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, mentorMsg]);
    }, 600);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="brutal-card bg-white w-full max-w-lg max-h-[85vh] flex flex-col p-0 overflow-hidden relative shadow-[8px_8px_0px_#212121]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-amber-400 p-4 border-b-2 border-black flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot size={22} className="text-black" />
            <div>
              <h2 className="text-lg font-bold font-sans tracking-tight text-black">
                German AI Tutor & Mentor
              </h2>
              <span className="font-mono text-[11px] text-gray-800">
                Active Grammar Helper
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 hover:bg-amber-300 rounded border-2 border-black bg-white"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        <div className="p-3 bg-amber-50 border-b-2 border-black flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => handleSend("Explain German case system (Dative vs Accusative)")}
            className="brutal-badge bg-white whitespace-nowrap hover:bg-amber-200 cursor-pointer"
          >
            💡 Explain Cases
          </button>
          <button
            onClick={() => handleSend("How do past tenses work in German stories?")}
            className="brutal-badge bg-white whitespace-nowrap hover:bg-amber-200 cursor-pointer"
          >
            📖 Past Tense Guide
          </button>
          {currentSentence && (
            <button
              onClick={() => handleSend(`Break down sentence: "${currentSentence}"`)}
              className="brutal-badge bg-amber-200 whitespace-nowrap hover:bg-amber-300 cursor-pointer border-amber-600"
            >
              🔍 Analyze Current Sentence
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-amber-50/20">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'mentor' && (
                <div className="w-8 h-8 rounded bg-amber-400 border-2 border-black flex items-center justify-center shrink-0">
                  <Bot size={18} />
                </div>
              )}

              <div
                className={`max-w-[80%] p-3.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_#212121] ${
                  msg.sender === 'user'
                    ? 'bg-amber-300 text-black font-sans'
                    : 'bg-white text-gray-900 font-sans'
                }`}
              >
                <p className="text-sm whitespace-pre-line leading-relaxed">{msg.text}</p>
                <span className="text-[10px] font-mono text-gray-500 block mt-1 text-right">
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded bg-emerald-400 border-2 border-black flex items-center justify-center shrink-0">
                  <User size={18} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-3 border-t-2 border-black bg-white flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask mentor a German question..."
            className="flex-1 border-2 border-black px-3 py-2 text-sm font-sans rounded outline-none focus:ring-2 focus:ring-amber-400"
          />
          <button
            onClick={() => handleSend()}
            className="brutal-btn py-2 px-4 text-xs bg-amber-400"
          >
            <span>Send</span>
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
