import { Logo } from './Logo';
import { ShoppingBag, Handshake, MapPin, Settings, ChevronRight } from 'lucide-react';
import type { Screen } from '../App';

interface MainPageProps {
  navigate: (screen: Screen, data?: any) => void;
}

const sections = [
  {
    id: 'marketplace' as Screen,
    icon: ShoppingBag,
    title: 'Маркет',
    description: 'Продать, купить, отдать',
    color: 'from-[#E8DED2] to-[#DED0C0]',
  },
  {
    id: 'tasks' as Screen,
    icon: Handshake,
    title: 'Поручения',
    description: 'Помочь или попросить помощь',
    color: 'from-[#D4E8E0] to-[#C0DED0]',
  },
  {
    id: 'recommendations' as Screen,
    icon: MapPin,
    title: 'Рекомендации',
    description: 'Места и мастера от соседей',
    color: 'from-[#E0E4E8] to-[#D0D8DE]',
  },
];

const recentActivity = [
  { type: 'market', title: 'Диван в хорошем состоянии', price: '5000 ₽', user: 'Анна', entrance: '2' },
  { type: 'task', title: 'Забрать посылку из почты', price: '200 ₽', user: 'Михаил', entrance: '3' },
  { type: 'market', title: 'Детская коляска', price: 'Отдам', user: 'Елена', entrance: '2' },
  { type: 'task', title: 'Полить цветы на неделю', price: '500 ₽', user: 'Ирина', entrance: '1' },
  { type: 'market', title: 'Велосипед горный', price: '8000 ₽', user: 'Дмитрий', entrance: '4' },
  { type: 'task', title: 'Помочь с переездом', price: '1000 ₽', user: 'Сергей', entrance: '2' },
];

export function MainPage({ navigate }: MainPageProps) {
  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <Logo size="small" />
            <div>
              <h1 className="text-[#2D2D2D]">Соседи</h1>
              <p className="text-[#6B6B6B]">ЖК "Солнечный"</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('settings')}
            className="p-2 hover:bg-[#FAF8F5] rounded-full transition-colors"
          >
            <Settings className="w-6 h-6 text-[#6B6B6B]" />
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Main sections */}
        <div className="space-y-4 mb-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => navigate(section.id)}
                className="w-full bg-gradient-to-br rounded-3xl p-6 shadow-md hover:shadow-lg transition-all text-left"
                style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}
              >
                <div className={`bg-gradient-to-br ${section.color} w-full h-full rounded-2xl p-6 flex items-center justify-between`}>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/80 rounded-2xl flex items-center justify-center shadow-sm">
                      <Icon className="w-7 h-7 text-[#8B7B6A]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h2 className="text-[#2D2D2D] mb-1">{section.title}</h2>
                      <p className="text-[#6B6B6B]">{section.description}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-6 h-6 text-[#8B7B6A]" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Recent activity */}
        <div className="mb-6">
          <h2 className="text-[#2D2D2D] mb-4">Активность дома</h2>
          <div className="space-y-3">
            {recentActivity.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-1 rounded-lg text-white ${
                        item.type === 'market' ? 'bg-[#D4C4B0]' : 'bg-[#B8D4C8]'
                      }`}>
                        {item.type === 'market' ? 'Маркет' : 'Поручение'}
                      </span>
                    </div>
                    <h3 className="text-[#2D2D2D] mb-1">{item.title}</h3>
                    <div className="flex items-center gap-2 text-[#6B6B6B]">
                      <span>{item.user}</span>
                      <span>•</span>
                      <span>Подъезд {item.entrance}</span>
                    </div>
                  </div>
                  <div className="text-[#8B7B6A]">
                    {item.price}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
