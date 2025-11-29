import { ArrowLeft, Send, Image, MapPin } from 'lucide-react';
import { useState } from 'react';
import type { Screen } from '../App';

interface ChatProps {
  userName: string | null;
  navigate: (screen: Screen, data?: any) => void;
}

const messages = [
  { id: 1, text: 'Здравствуйте! Диван еще актуален?', sender: 'other', time: '14:23' },
  { id: 2, text: 'Да, актуален! Можно посмотреть сегодня вечером?', sender: 'me', time: '14:25' },
  { id: 3, text: 'Отлично, во сколько удобно?', sender: 'other', time: '14:26' },
  { id: 4, text: 'В 18:00 подойдет? Подъезд 2, квартира 25', sender: 'me', time: '14:27' },
  { id: 5, text: 'Идеально, буду!', sender: 'other', time: '14:28' },
];

export function Chat({ userName, navigate }: ChatProps) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      setMessage('');
    }
  };

  return (
    <div className="h-screen bg-[#FAF8F5] flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <button
          onClick={() => navigate('marketplace')}
          className="flex items-center gap-2 text-[#6B6B6B] hover:text-[#2D2D2D] transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Назад</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#D4C4B0] to-[#C4B4A0] rounded-full" />
          <div>
            <h2 className="text-[#2D2D2D]">{userName || 'Сосед'}</h2>
            <p className="text-[#6B6B6B]">Подъезд 2</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                  msg.sender === 'me'
                    ? 'bg-[#8B7B6A] text-white rounded-br-sm'
                    : 'bg-white text-[#2D2D2D] rounded-bl-sm shadow-sm'
                }`}
              >
                <p className="mb-1">{msg.text}</p>
                <p
                  className={`text-xs ${
                    msg.sender === 'me' ? 'text-white/70' : 'text-[#A0A0A0]'
                  }`}
                >
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="px-6 py-3 bg-white border-t border-[#F0EDE7]">
        <div className="flex gap-3 mb-3">
          <button className="flex-1 bg-[#FAF8F5] text-[#6B6B6B] py-2 rounded-xl hover:bg-[#F0EDE7] transition-colors flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Локация</span>
          </button>
          <button className="flex-1 bg-[#FAF8F5] text-[#6B6B6B] py-2 rounded-xl hover:bg-[#F0EDE7] transition-colors flex items-center justify-center gap-2">
            <span>Цена</span>
          </button>
        </div>
      </div>

      {/* Input */}
      <div className="px-6 pb-6 bg-white">
        <div className="flex items-center gap-3">
          <button className="p-3 bg-[#FAF8F5] rounded-xl hover:bg-[#F0EDE7] transition-colors">
            <Image className="w-5 h-5 text-[#6B6B6B]" />
          </button>
          <input
            type="text"
            placeholder="Сообщение..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 px-4 py-3 bg-[#FAF8F5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4C4B0]"
          />
          <button
            onClick={handleSend}
            className="p-3 bg-[#8B7B6A] text-white rounded-xl hover:bg-[#7A6A59] transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
