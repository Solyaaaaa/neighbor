import { useState } from 'react';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import type { Screen } from '../App';

interface MarketplaceProps {
  navigate: (screen: Screen, data?: any) => void;
}

const products = [
  { id: 1, title: 'Диван в хорошем состоянии', price: '5000 ₽', image: 'furniture sofa', user: 'Анна С.', entrance: '2', myEntrance: true },
  { id: 2, title: 'Детская коляска', price: 'Отдам', image: 'baby stroller', user: 'Елена М.', entrance: '2', myEntrance: true },
  { id: 3, title: 'Велосипед горный', price: '8000 ₽', image: 'mountain bike', user: 'Дмитрий К.', entrance: '4', myEntrance: false },
  { id: 4, title: 'Стиральная машина', price: '12000 ₽', image: 'washing machine', user: 'Мария П.', entrance: '3', myEntrance: false },
  { id: 5, title: 'Комнатные растения', price: '500 ₽', image: 'indoor plants', user: 'Ирина Б.', entrance: '2', myEntrance: true },
  { id: 6, title: 'Книжная полка', price: '2000 ₽', image: 'bookshelf wood', user: 'Алексей Т.', entrance: '1', myEntrance: false },
  { id: 7, title: 'Настольная лампа', price: 'Отдам', image: 'desk lamp', user: 'Ольга Н.', entrance: '2', myEntrance: true },
  { id: 8, title: 'Гитара акустическая', price: '6000 ₽', image: 'acoustic guitar', user: 'Павел Р.', entrance: '4', myEntrance: false },
];

const categories = ['Все', 'Мебель', 'Техника', 'Детское', 'Растения', 'Спорт', 'Отдам'];

export function Marketplace({ navigate }: MarketplaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <h1 className="mb-4 text-[#2D2D2D]">Маркет соседей</h1>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A0A0A0]" />
          <input
            type="text"
            placeholder="Поиск товаров"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#FAF8F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#D4C4B0]"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white rounded-lg transition-colors"
          >
            <SlidersHorizontal className="w-5 h-5 text-[#6B6B6B]" />
          </button>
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

      {/* Products grid */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <button
              key={product.id}
              onClick={() => navigate('product', { productId: product.id })}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all text-left"
            >
              <div className="aspect-square bg-[#F0EDE7] relative">
                {product.myEntrance && (
                  <div className="absolute top-2 left-2 bg-[#8B7B6A] text-white px-2 py-1 rounded-lg flex items-center gap-1 text-xs">
                    <MapPin className="w-3 h-3" />
                    Мой подъезд
                  </div>
                )}
              </div>
              <div className="p-3">
                <h3 className="text-[#2D2D2D] mb-1 line-clamp-2">{product.title}</h3>
                <div className="text-[#8B7B6A] mb-2">{product.price}</div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[#D4C4B0] rounded-full" />
                  <div className="text-[#6B6B6B]">
                    {product.user}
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
