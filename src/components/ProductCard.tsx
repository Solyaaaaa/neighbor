import { ArrowLeft, Star, MessageCircle, ShoppingCart, DollarSign } from 'lucide-react';
import type { Screen } from '../App';

interface ProductCardProps {
  productId: number | null;
  navigate: (screen: Screen, data?: any) => void;
}

const productDetails: Record<number, any> = {
  1: {
    title: 'Диван в хорошем состоянии',
    price: '5000 ₽',
    condition: 'Отличное',
    description: 'Продаю удобный диван из-за переезда. Пользовались 2 года, состояние отличное, без пятен и повреждений. Размеры: 200x90 см. Цвет серый. Самовывоз из подъезда 2, этаж 5.',
    seller: { name: 'Анна С.', entrance: '2', floor: '5', rating: 4.8, reviews: 12 },
  },
  2: {
    title: 'Детская коляска',
    price: 'Отдам',
    condition: 'Хорошее',
    description: 'Отдам детскую коляску, ребенок вырос. Коляска в хорошем состоянии, легкая, удобная для прогулок. Есть дождевик и москитная сетка.',
    seller: { name: 'Елена М.', entrance: '2', floor: '3', rating: 5.0, reviews: 8 },
  },
};

export function ProductCard({ productId, navigate }: ProductCardProps) {
  if (!productId || !productDetails[productId]) {
    return null;
  }

  const product = productDetails[productId];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <button
          onClick={() => navigate('marketplace')}
          className="flex items-center gap-2 text-[#6B6B6B] hover:text-[#2D2D2D] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Назад</span>
        </button>
      </div>

      {/* Product image */}
      <div className="aspect-square bg-gradient-to-br from-[#F0EDE7] to-[#E8DED2]" />

      {/* Product info */}
      <div className="px-6 py-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm mb-4">
          <div className="flex items-start justify-between mb-4">
            <h1 className="flex-1 text-[#2D2D2D]">{product.title}</h1>
            <div className="text-[#8B7B6A]">{product.price}</div>
          </div>

          <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[#F0EDE7]">
            <div className="px-3 py-1 bg-[#E8F5E9] text-[#4CAF50] rounded-lg">
              {product.condition}
            </div>
          </div>

          <p className="text-[#6B6B6B] leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Seller info */}
        <div className="bg-white rounded-3xl p-6 shadow-sm mb-24">
          <h2 className="text-[#2D2D2D] mb-4">Продавец</h2>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#D4C4B0] to-[#C4B4A0] rounded-full" />
            <div className="flex-1">
              <h3 className="text-[#2D2D2D] mb-1">{product.seller.name}</h3>
              <p className="text-[#6B6B6B]">
                Подъезд {product.seller.entrance}, этаж {product.seller.floor}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-[#F59E0B]">
                <Star className="w-4 h-4 fill-current" />
                <span>{product.seller.rating}</span>
              </div>
              <p className="text-[#6B6B6B]">{product.seller.reviews} отзывов</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#F0EDE7] p-6 shadow-lg max-w-md mx-auto">
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => navigate('chat', { userName: product.seller.name })}
            className="flex flex-col items-center justify-center gap-2 py-3 bg-[#FAF8F5] rounded-2xl hover:bg-[#F0EDE7] transition-colors"
          >
            <MessageCircle className="w-6 h-6 text-[#6B6B6B]" />
            <span className="text-[#6B6B6B]">Написать</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-2 py-3 bg-[#FAF8F5] rounded-2xl hover:bg-[#F0EDE7] transition-colors">
            <ShoppingCart className="w-6 h-6 text-[#6B6B6B]" />
            <span className="text-[#6B6B6B]">Купить</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-2 py-3 bg-[#8B7B6A] text-white rounded-2xl hover:bg-[#7A6A59] transition-colors">
            <DollarSign className="w-6 h-6" />
            <span>Цена</span>
          </button>
        </div>
      </div>
    </div>
  );
}
