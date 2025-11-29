import { useState } from 'react';
import { Search, MapPin, ChevronRight } from 'lucide-react';

interface ChooseComplexProps {
  onComplete: () => void;
}

export function ChooseComplex({ onComplete }: ChooseComplexProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedComplex, setSelectedComplex] = useState('ЖК "Солнечный"');
  const [entrance, setEntrance] = useState('2');
  const [floor, setFloor] = useState('5');

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col">
      <div className="bg-white px-6 pt-12 pb-6">
        <h1 className="mb-2 text-[#2D2D2D]">Выберите ваш ЖК</h1>
        <p className="text-[#6B6B6B]">
          Это поможет найти соседей из вашего дома
        </p>
      </div>

      <div className="flex-1 px-6 py-6">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A0A0A0]" />
          <input
            type="text"
            placeholder="Поиск по названию ЖК"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-sm border border-[#E8E8E8] focus:outline-none focus:border-[#D4C4B0]"
          />
        </div>

        {/* Detected complex */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-[#6B6B6B] mb-3">
            <MapPin className="w-4 h-4" />
            <span>Определено по геолокации</span>
          </div>
          
          <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-[#8B7B6A]">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-[#2D2D2D] mb-1">{selectedComplex}</h3>
                <p className="text-[#6B6B6B]">ул. Примерная, 123</p>
              </div>
              <div className="w-3 h-3 rounded-full bg-[#8B7B6A] mt-1" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#6B6B6B] mb-2">
                  Подъезд
                </label>
                <input
                  type="text"
                  value={entrance}
                  onChange={(e) => setEntrance(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF8F5] rounded-xl border border-[#E8E8E8] focus:outline-none focus:border-[#D4C4B0]"
                />
              </div>
              <div>
                <label className="block text-[#6B6B6B] mb-2">
                  Этаж
                </label>
                <input
                  type="text"
                  value={floor}
                  onChange={(e) => setFloor(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF8F5] rounded-xl border border-[#E8E8E8] focus:outline-none focus:border-[#D4C4B0]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Other complexes */}
        <div className="space-y-3">
          {['ЖК "Зеленый парк"', 'ЖК "Новая высота"', 'ЖК "Riverside"'].map((complex) => (
            <button
              key={complex}
              onClick={() => setSelectedComplex(complex)}
              className="w-full bg-white rounded-2xl p-5 shadow-sm text-left hover:border-[#D4C4B0] border border-transparent transition-colors"
            >
              <h3 className="text-[#2D2D2D] mb-1">{complex}</h3>
              <p className="text-[#6B6B6B]">ул. Другая, {Math.floor(Math.random() * 100)}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 bg-white">
        <button
          onClick={onComplete}
          className="w-full bg-[#8B7B6A] text-white py-4 rounded-2xl shadow-lg hover:bg-[#7A6A59] transition-colors flex items-center justify-center gap-2"
        >
          Продолжить
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
