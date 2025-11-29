import { Plus, Package, Home, Wrench, Heart, Search } from 'lucide-react';
import { useState } from 'react';
import type { Screen } from '../App';

interface TasksProps {
  navigate: (screen: Screen, data?: any) => void;
}

const tasks = [
  { id: 1, icon: Package, title: 'Забрать посылку из почты', reward: '200 ₽', user: 'Михаил К.', entrance: '3', tags: ['Сегодня'], urgent: false },
  { id: 2, icon: Heart, title: 'Полить цветы на неделю', reward: '500 ₽', user: 'Ирина Б.', entrance: '1', tags: ['На выходных'], urgent: false },
  { id: 3, icon: Home, title: 'Помочь с переездом', reward: '1000 ₽', user: 'Сергей Р.', entrance: '2', tags: ['Срочно'], urgent: true },
  { id: 4, icon: Wrench, title: 'Подлатать кран на кухне', reward: '800 ₽', user: 'Алексей В.', entrance: '4', tags: ['Сегодня'], urgent: false },
  { id: 5, icon: Package, title: 'Принять курьера с мебелью', reward: '300 ₽', user: 'Мария С.', entrance: '2', tags: ['Срочно'], urgent: true },
  { id: 6, icon: Heart, title: 'Выгулять собаку', reward: '400 ₽', user: 'Ольга П.', entrance: '3', tags: ['Сегодня'], urgent: false },
];

const categories = ['Все', 'Доставка', 'Уборка', 'Ремонт', 'Помощь'];

export function Tasks({ navigate }: TasksProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <h1 className="mb-4 text-[#2D2D2D]">Поручения соседей</h1>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A0A0A0]" />
          <input
            type="text"
            placeholder="Поиск поручений"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#FAF8F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#D4C4B0]"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-[#8B7B6A] text-white'
                  : 'bg-[#F0EDE7] text-[#6B6B6B] hover:bg-[#E8DED2]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks list */}
      <div className="px-6 py-6">
        <div className="space-y-4">
          {tasks.map((task) => {
            const Icon = task.icon;
            return (
              <div
                key={task.id}
                className={`bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all ${
                  task.urgent ? 'border-2 border-[#F59E0B]' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    task.urgent ? 'bg-[#FEF3C7]' : 'bg-[#E8F5E9]'
                  }`}>
                    <Icon className={`w-6 h-6 ${task.urgent ? 'text-[#F59E0B]' : 'text-[#4CAF50]'}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-[#2D2D2D] flex-1">{task.title}</h3>
                      <div className="text-[#8B7B6A]">{task.reward}</div>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 bg-[#D4C4B0] rounded-full" />
                      <span className="text-[#6B6B6B]">{task.user}</span>
                      <span className="text-[#A0A0A0]">•</span>
                      <span className="text-[#6B6B6B]">Подъезд {task.entrance}</span>
                    </div>
                    <div className="flex gap-2">
                      {task.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 rounded-lg text-white ${
                            tag === 'Срочно' ? 'bg-[#F59E0B]' : 'bg-[#8B7B6A]'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Create task button */}
      <button
        onClick={() => navigate('create-task')}
        className="fixed bottom-24 right-6 w-14 h-14 bg-[#8B7B6A] text-white rounded-full shadow-lg hover:bg-[#7A6A59] transition-all flex items-center justify-center"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
