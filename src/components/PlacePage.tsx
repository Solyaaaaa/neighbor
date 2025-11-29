import { ArrowLeft, Star, MapPin, Clock, Phone, ThumbsUp } from 'lucide-react';
import type { Screen } from '../App';

interface PlacePageProps {
  placeId: number | null;
  navigate: (screen: Screen, data?: any) => void;
}

const placeDetails: Record<number, any> = {
  1: {
    name: 'Кофейня "У дома"',
    rating: 4.8,
    reviews: [
      { author: 'Анна С.', entrance: '2', rating: 5, text: 'Отличный кофе и круассаны, очень близко! Хожу каждое утро перед работой.' },
      { author: 'Михаил К.', entrance: '3', rating: 5, text: 'Уютная атмосфера, вежливые бариста. Капучино просто супер!' },
      { author: 'Елена М.', entrance: '2', rating: 4, text: 'Хорошее место, но иногда долго готовят. В целом рекомендую.' },
    ],
    address: 'ул. Примерная, 125',
    hours: '8:00 - 22:00',
    phone: '+7 (999) 123-45-67',
  },
  3: {
    name: 'Мастер Иван - сантехник',
    rating: 5.0,
    reviews: [
      { author: 'Дмитрий К.', entrance: '4', rating: 5, text: 'Быстро, качественно, недорого. Рекомендую! Починил кран за 20 минут.' },
      { author: 'Ирина Б.', entrance: '1', rating: 5, text: 'Очень профессиональный мастер, все объясняет, делает аккуратно.' },
      { author: 'Сергей Р.', entrance: '2', rating: 5, text: 'Спасибо Ивану! Помог с трубами, теперь все работает идеально.' },
    ],
    phone: '+7 (999) 987-65-43',
  },
};

export function PlacePage({ placeId, navigate }: PlacePageProps) {
  if (!placeId || !placeDetails[placeId]) {
    return null;
  }

  const place = placeDetails[placeId];

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <button
          onClick={() => navigate('recommendations')}
          className="flex items-center gap-2 text-[#6B6B6B] hover:text-[#2D2D2D] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Назад</span>
        </button>
      </div>

      {/* Banner */}
      <div className="aspect-[2/1] bg-gradient-to-br from-[#F0EDE7] to-[#E8DED2]" />

      {/* Info */}
      <div className="px-6 py-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm mb-4">
          <h1 className="text-[#2D2D2D] mb-4">{place.name}</h1>
          
          <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[#F0EDE7]">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#F59E0B] fill-current" />
              <span className="text-[#2D2D2D]">{place.rating}</span>
              <span className="text-[#6B6B6B]">({place.reviews.length} отзывов)</span>
            </div>
          </div>

          {place.address && (
            <div className="flex items-start gap-3 mb-3">
              <MapPin className="w-5 h-5 text-[#6B6B6B] flex-shrink-0 mt-0.5" />
              <span className="text-[#6B6B6B]">{place.address}</span>
            </div>
          )}

          {place.hours && (
            <div className="flex items-start gap-3 mb-3">
              <Clock className="w-5 h-5 text-[#6B6B6B] flex-shrink-0 mt-0.5" />
              <span className="text-[#6B6B6B]">{place.hours}</span>
            </div>
          )}

          {place.phone && (
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#6B6B6B] flex-shrink-0 mt-0.5" />
              <span className="text-[#6B6B6B]">{place.phone}</span>
            </div>
          )}
        </div>

        {/* Neighbors recommendations */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-4">
            <ThumbsUp className="w-5 h-5 text-[#8B7B6A]" />
            <h2 className="text-[#2D2D2D]">Рекомендуют соседи</h2>
          </div>

          <div className="space-y-4">
            {place.reviews.map((review: any, index: number) => (
              <div key={index} className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#D4C4B0] to-[#C4B4A0] rounded-full" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-[#2D2D2D]">{review.author}</h3>
                      <div className="flex items-center gap-1 text-[#F59E0B]">
                        <Star className="w-4 h-4 fill-current" />
                        <span>{review.rating}</span>
                      </div>
                    </div>
                    <p className="text-[#6B6B6B]">Подъезд {review.entrance}</p>
                  </div>
                </div>
                <p className="text-[#2D2D2D] leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add review button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#F0EDE7] p-6 shadow-lg max-w-md mx-auto">
        <button
          onClick={() => navigate('add-review', { placeId })}
          className="w-full bg-[#8B7B6A] text-white py-4 rounded-2xl shadow-lg hover:bg-[#7A6A59] transition-colors"
        >
          Добавить свой отзыв
        </button>
      </div>
    </div>
  );
}
