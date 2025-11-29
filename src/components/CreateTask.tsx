import { ArrowLeft, Package, Home, Wrench, Heart } from 'lucide-react';
import { useState } from 'react';
import type { Screen } from '../App';

interface CreateTaskProps {
  navigate: (screen: Screen, data?: any) => void;
}

const categories = [
  { id: 'delivery', icon: Package, label: 'Доставка' },
  { id: 'cleaning', icon: Home, label: 'Уборка' },
  { id: 'repair', icon: Wrench, label: 'Ремонт' },
  { id: 'help', icon: Heart, label: 'Помощь' },
];

export function CreateTask({ navigate }: CreateTaskProps) {
  const [selectedCategory, setSelectedCategory] = useState('delivery');
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [deadline, setDeadline] = useState('today');
  const [reward, setReward] = useState('');

  const handleSubmit = () => {
    navigate('tasks');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <button
          onClick={() => navigate('tasks')}
          className="flex items-center gap-2 text-[#6B6B6B] hover:text-[#2D2D2D] transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Назад</span>
        </button>
        <h1 className="text-[#2D2D2D]">Создать поручение</h1>
      </div>

      <div className="px-6 py-6">
        {/* Category selection */}
        <div className="mb-6">
          <label className="block text-[#2D2D2D] mb-3">Категория</label>
          <div className="grid grid-cols-4 gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all ${
                    selectedCategory === category.id
                      ? 'bg-[#8B7B6A] text-white shadow-md'
                      : 'bg-white text-[#6B6B6B] hover:bg-[#F0EDE7]'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-xs">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Title */}
        <div className="mb-6">
          <label className="block text-[#2D2D2D] mb-3">Описание одной фразой</label>
          <input
            type="text"
            placeholder="Например: Забрать посылку из почты"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-4 bg-white rounded-2xl border border-[#E8E8E8] focus:outline-none focus:border-[#D4C4B0]"
          />
        </div>

        {/* Details */}
        <div className="mb-6">
          <label className="block text-[#2D2D2D] mb-3">Детали</label>
          <textarea
            placeholder="Опишите подробности поручения..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={4}
            className="w-full px-4 py-4 bg-white rounded-2xl border border-[#E8E8E8] focus:outline-none focus:border-[#D4C4B0] resize-none"
          />
        </div>

        {/* Deadline */}
        <div className="mb-6">
          <label className="block text-[#2D2D2D] mb-3">Срок</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'today', label: 'Сегодня' },
              { id: 'weekend', label: 'Выходные' },
              { id: 'flexible', label: 'Гибкий' },
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => setDeadline(option.id)}
                className={`py-3 rounded-2xl transition-all ${
                  deadline === option.id
                    ? 'bg-[#8B7B6A] text-white'
                    : 'bg-white text-[#6B6B6B] hover:bg-[#F0EDE7]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reward */}
        <div className="mb-6">
          <label className="block text-[#2D2D2D] mb-3">Вознаграждение</label>
          <div className="relative">
            <input
              type="number"
              placeholder="0"
              value={reward}
              onChange={(e) => setReward(e.target.value)}
              className="w-full px-4 py-4 pr-12 bg-white rounded-2xl border border-[#E8E8E8] focus:outline-none focus:border-[#D4C4B0]"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6B6B]">₽</span>
          </div>
        </div>

        {/* Submit button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-[#8B7B6A] text-white py-4 rounded-2xl shadow-lg hover:bg-[#7A6A59] transition-colors"
        >
          Опубликовать поручение
        </button>
      </div>
    </div>
  );
}
