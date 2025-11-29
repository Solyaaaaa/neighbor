import { Settings, Star, ShoppingBag, Handshake, MessageCircle } from 'lucide-react';
import type { Screen } from '../App';

interface ProfileProps {
  navigate: (screen: Screen, data?: any) => void;
}

const activities = [
  { type: 'market', title: 'Диван в хорошем состоянии', status: 'Продан', date: '2 дня назад' },
  { type: 'task', title: 'Полить цветы', status: 'Выполнено', date: '5 дней назад' },
  { type: 'review', title: 'Кофейня "У дома"', status: '5 звезд', date: '1 неделю назад' },
  { type: 'market', title: 'Велосипед', status: 'Активно', date: '2 недели назад' },
];

export function Profile({ navigate }: ProfileProps) {
  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#E8DED2] to-[#D4C4B0] px-6 pt-12 pb-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-[#8B7B6A] to-[#7A6A59] rounded-full shadow-lg" />
            <div>
              <h1 className="text-white mb-1">Анна Соколова</h1>
              <p className="text-white/80">Подъезд 2, этаж 5</p>
            </div>
          </div>
          <button
            onClick={() => navigate('settings')}
            className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
          >
            <Settings className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="text-white mb-1">4.8</div>
            <div className="flex items-center justify-center gap-1 text-white/80">
              <Star className="w-4 h-4 fill-current" />
              <span>Рейтинг</span>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="text-white mb-1">12</div>
            <div className="text-white/80">Отзывов</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="text-white mb-1">8</div>
            <div className="text-white/80">Сделок</div>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={() => navigate('marketplace')}
            className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-left"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#E8DED2] to-[#D4C4B0] rounded-2xl flex items-center justify-center mb-3">
              <ShoppingBag className="w-6 h-6 text-[#8B7B6A]" />
            </div>
            <h3 className="text-[#2D2D2D] mb-1">Мои товары</h3>
            <p className="text-[#6B6B6B]">3 активных</p>
          </button>

          <button
            onClick={() => navigate('tasks')}
            className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-left"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#D4E8E0] to-[#C0DED0] rounded-2xl flex items-center justify-center mb-3">
              <Handshake className="w-6 h-6 text-[#4CAF50]" />
            </div>
            <h3 className="text-[#2D2D2D] mb-1">Поручения</h3>
            <p className="text-[#6B6B6B]">2 выполнено</p>
          </button>

          <button className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-left">
            <div className="w-12 h-12 bg-gradient-to-br from-[#FFF5E5] to-[#FFE8D0] rounded-2xl flex items-center justify-center mb-3">
              <Star className="w-6 h-6 text-[#F59E0B]" />
            </div>
            <h3 className="text-[#2D2D2D] mb-1">Отзывы</h3>
            <p className="text-[#6B6B6B]">12 написано</p>
          </button>

          <button className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-left">
            <div className="w-12 h-12 bg-gradient-to-br from-[#E0E4E8] to-[#D0D8DE] rounded-2xl flex items-center justify-center mb-3">
              <MessageCircle className="w-6 h-6 text-[#6B6B6B]" />
            </div>
            <h3 className="text-[#2D2D2D] mb-1">Сообщения</h3>
            <p className="text-[#6B6B6B]">5 новых</p>
          </button>
        </div>

        {/* Activity history */}
        <div>
          <h2 className="text-[#2D2D2D] mb-4">История активности</h2>
          <div className="space-y-3">
            {activities.map((activity, index) => {
              const icons = {
                market: ShoppingBag,
                task: Handshake,
                review: Star,
              };
              const Icon = icons[activity.type as keyof typeof icons];

              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4"
                >
                  <div className="w-10 h-10 bg-[#F0EDE7] rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#8B7B6A]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#2D2D2D] mb-1">{activity.title}</h3>
                    <p className="text-[#6B6B6B]">{activity.date}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-lg ${
                    activity.status === 'Продан' || activity.status === 'Выполнено'
                      ? 'bg-[#E8F5E9] text-[#4CAF50]'
                      : activity.status === 'Активно'
                      ? 'bg-[#FEF3C7] text-[#F59E0B]'
                      : 'bg-[#FFF5E5] text-[#F59E0B]'
                  }`}>
                    {activity.status}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
