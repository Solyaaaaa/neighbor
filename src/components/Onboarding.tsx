import { useState } from 'react';
import { Logo } from './Logo';
import { ChevronRight, ShoppingBag, Handshake, MapPin, Home } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: Home,
    title: 'Соседи ближе, чем кажется',
    description: 'Мини-приложение для жителей вашего ЖК. Покупайте, продавайте, помогайте друг другу и делитесь рекомендациями.',
  },
  {
    icon: ShoppingBag,
    title: 'Маркет вещей внутри дома',
    description: 'Продавайте и покупайте вещи у соседей без доставки и риска. Все в пределах вашего дома.',
  },
  {
    icon: Handshake,
    title: 'Поручения и помощь',
    description: 'Помогайте соседям с бытовыми мелочами: доставка посылок, полив цветов, мелкий ремонт.',
  },
  {
    icon: MapPin,
    title: 'Честные рекомендации мест',
    description: 'Рестораны, врачи, мастера по ремонту — с реальными отзывами жителей вашего дома.',
  },
];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF8F5] to-[#F0EDE7] flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="mb-12">
          <Logo size="large" />
        </div>

        <div className="w-24 h-24 rounded-full bg-white shadow-lg flex items-center justify-center mb-8">
          <Icon className="w-12 h-12 text-[#8B7B6A]" strokeWidth={1.5} />
        </div>

        <h1 className="text-center mb-4 text-[#2D2D2D] px-4">
          {slide.title}
        </h1>

        <p className="text-center text-[#6B6B6B] px-8 max-w-sm">
          {slide.description}
        </p>

        {/* Dots indicator */}
        <div className="flex gap-2 mt-12">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-8 bg-[#8B7B6A]'
                  : 'w-2 bg-[#D4C4B0]'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-6">
        <button
          onClick={handleNext}
          className="w-full bg-[#8B7B6A] text-white py-4 rounded-2xl shadow-lg hover:bg-[#7A6A59] transition-colors flex items-center justify-center gap-2"
        >
          {currentSlide < slides.length - 1 ? 'Далее' : 'Начать'}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
