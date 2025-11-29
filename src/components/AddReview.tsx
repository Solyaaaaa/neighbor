import { ArrowLeft, Star } from 'lucide-react';
import { useState } from 'react';
import type { Screen } from '../App';

interface AddReviewProps {
  placeId: number | null;
  navigate: (screen: Screen, data?: any) => void;
}

const tags = [
  'Дорого',
  'Быстро',
  'Дружелюбно',
  'Близко к дому',
  'Рекомендую',
  'Качественно',
  'Профессионально',
  'Уютно',
];

export function AddReview({ placeId, navigate }: AddReviewProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    navigate('place', { placeId });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <button
          onClick={() => navigate('place', { placeId })}
          className="flex items-center gap-2 text-[#6B6B6B] hover:text-[#2D2D2D] transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Назад</span>
        </button>
        <h1 className="text-[#2D2D2D]">Добавить отзыв</h1>
      </div>

      <div className="px-6 py-6">
        {/* Rating */}
        <div className="bg-white rounded-3xl p-6 shadow-sm mb-4">
          <label className="block text-[#2D2D2D] mb-4">Ваша оценка</label>
          <div className="flex gap-2 justify-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`w-12 h-12 ${
                    star <= (hoverRating || rating)
                      ? 'text-[#F59E0B] fill-current'
                      : 'text-[#E8E8E8]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Review text */}
        <div className="bg-white rounded-3xl p-6 shadow-sm mb-4">
          <label className="block text-[#2D2D2D] mb-4">Ваш отзыв</label>
          <textarea
            placeholder="Поделитесь своими впечатлениями (до 200 символов)"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value.slice(0, 200))}
            rows={4}
            className="w-full px-4 py-4 bg-[#FAF8F5] rounded-2xl border border-[#E8E8E8] focus:outline-none focus:border-[#D4C4B0] resize-none"
          />
          <div className="text-right text-[#6B6B6B] mt-2">
            {reviewText.length}/200
          </div>
        </div>

        {/* Tags */}
        <div className="bg-white rounded-3xl p-6 shadow-sm mb-4">
          <label className="block text-[#2D2D2D] mb-4">Теги</label>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedTags.includes(tag)
                    ? 'bg-[#8B7B6A] text-white'
                    : 'bg-[#F0EDE7] text-[#6B6B6B] hover:bg-[#E8DED2]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Submit button */}
        <button
          onClick={handleSubmit}
          disabled={rating === 0 || reviewText.trim() === ''}
          className="w-full bg-[#8B7B6A] text-white py-4 rounded-2xl shadow-lg hover:bg-[#7A6A59] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Опубликовать отзыв
        </button>
      </div>
    </div>
  );
}
