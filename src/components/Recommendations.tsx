import { Search, Utensils, Scissors, Wrench, Stethoscope, Sparkles, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import type { Screen } from '../App';

interface RecommendationsProps {
  navigate: (screen: Screen, data?: any) => void;
}

const categories = [
  { id: 'food', icon: Utensils, label: 'Еда', color: 'from-[#FFE5E5] to-[#FFD0D0]' },
  { id: 'beauty', icon: Scissors, label: 'Красота', color: 'from-[#E5F5FF] to-[#D0E8FF]' },
  { id: 'repair', icon: Wrench, label: 'Ремонт', color: 'from-[#FFF5E5] to-[#FFE8D0]' },
  { id: 'health', icon: Stethoscope, label: 'Врачи', color: 'from-[#E5FFE5] to-[#D0FFD0]' },
  { id: 'cleaning', icon: Sparkles, label: 'Клининг', color: 'from-[#F5E5FF] to-[#E8D0FF]' },
  { id: 'shops', icon: ShoppingBag, label: 'Магазины', color: 'from-[#FFE5F5] to-[#FFD0E8]' },
];

const places = [
  { id: 1, name: 'Кофейня "У дома"', category: 'food', rating: 4.8, reviews: 15, author: 'Анна С.', entrance: '2', shortReview: 'Отличный кофе и круассаны, очень близко!' },
  { id: 2, name: 'Парикмахерская "Стиль"', category: 'beauty', rating: 4.9, reviews: 23, author: 'Мария П.', entrance: '1', shortReview: 'Лучший мастер по окрашиванию, хожу уже год' },
  { id: 3, name: 'Мастер Иван - сантехник', category: 'repair', rating: 5.0, reviews: 18, author: 'Дмитрий К.', entrance: '4', shortReview: 'Быстро, качественно, недорого. Рекомендую!' },
  { id: 4, name: 'Клиника "Здоровье"', category: 'health', rating: 4.7, reviews: 31, author: 'Ирина Б.', entrance: '3', shortReview: 'Профессиональные врачи, удобная запись' },
  { id: 5, name: 'Клининг "Чистота"', category: 'cleaning', rating: 4.6, reviews: 12, author: 'Елена М.', entrance: '2', shortReview: 'Убирают отлично, девочки аккуратные' },
  { id: 6, name: 'Продукты "24/7"', category: 'shops', rating: 4.5, reviews: 28, author: 'Сергей Р.', entrance: '1', shortReview: 'Всегда свежие продукты, работают круглосуточно' },
];

export function Recommendations({ navigate }: RecommendationsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredPlaces = selectedCategory
    ? places.filter(place => place.category === selectedCategory)
    : places;

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <h1 className="mb-4 text-[#2D2D2D]">Рекомендации соседей</h1>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A0A0A0]" />
          <input
            type="text"
            placeholder="Поиск мест"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#FAF8F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#D4C4B0]"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-3 gap-3 mb-6">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(isSelected ? null : category.id)}
                className={`flex flex-col items-center gap-3 p-4 rounded-2xl transition-all ${
                  isSelected ? 'bg-[#8B7B6A] text-white shadow-md' : 'bg-white hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${
                  isSelected ? 'from-white/20 to-white/10' : category.color
                }`}>
                  <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-[#6B6B6B]'}`} />
                </div>
                <span className={`${isSelected ? 'text-white' : 'text-[#6B6B6B]'}`}>
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Places list */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[#2D2D2D]">
              {selectedCategory ? 'Рекомендации' : 'Все рекомендации'}
            </h2>
            <span className="text-[#6B6B6B]">{filteredPlaces.length}</span>
          </div>

          {filteredPlaces.map((place) => (
            <button
              key={place.id}
              onClick={() => navigate('place', { placeId: place.id })}
              className="w-full bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all text-left"
            >
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#F0EDE7] to-[#E8DED2] rounded-2xl flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-[#2D2D2D] flex-1">{place.name}</h3>
                    <div className="flex items-center gap-1 text-[#F59E0B] flex-shrink-0">
                      <Star className="w-4 h-4 fill-current" />
                      <span>{place.rating}</span>
                    </div>
                  </div>
                  <p className="text-[#6B6B6B] mb-3 line-clamp-2">
                    {place.shortReview}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#D4C4B0] rounded-full" />
                    <span className="text-[#6B6B6B]">{place.author}</span>
                    <span className="px-2 py-1 bg-[#E8F5E9] text-[#4CAF50] rounded-lg text-xs">
                      Проверено соседями
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
