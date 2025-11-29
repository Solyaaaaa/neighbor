import { ArrowLeft, Bell, Eye, Home, Shield, ChevronRight } from 'lucide-react';
import type { Screen } from '../App';

interface SettingsProps {
  navigate: (screen: Screen, data?: any) => void;
}

const settingsGroups = [
  {
    title: 'Уведомления',
    items: [
      { icon: Bell, label: 'Новые сообщения', value: 'Включены' },
      { icon: Bell, label: 'Новые товары', value: 'Включены' },
      { icon: Bell, label: 'Новые поручения', value: 'Выключены' },
    ],
  },
  {
    title: 'Приватность',
    items: [
      { icon: Eye, label: 'Отображение этажа', value: 'Показывать' },
      { icon: Home, label: 'Видимость профиля', value: 'Соседям' },
    ],
  },
  {
    title: 'Дом',
    items: [
      { icon: Home, label: 'Привязка к ЖК', value: 'ЖК "Солнечный"' },
    ],
  },
];

export function Settings({ navigate }: SettingsProps) {
  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <button
          onClick={() => navigate('main')}
          className="flex items-center gap-2 text-[#6B6B6B] hover:text-[#2D2D2D] transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Назад</span>
        </button>
        <h1 className="text-[#2D2D2D]">Настройки</h1>
      </div>

      <div className="px-6 py-6">
        {settingsGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="mb-6">
            <h2 className="text-[#2D2D2D] mb-3">{group.title}</h2>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {group.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <button
                    key={itemIndex}
                    className={`w-full flex items-center justify-between p-4 hover:bg-[#FAF8F5] transition-colors ${
                      itemIndex !== group.items.length - 1 ? 'border-b border-[#F0EDE7]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#6B6B6B]" />
                      <span className="text-[#2D2D2D]">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#6B6B6B]">{item.value}</span>
                      <ChevronRight className="w-5 h-5 text-[#A0A0A0]" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Privacy policy */}
        <div className="mb-6">
          <h2 className="text-[#2D2D2D] mb-3">Информация</h2>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <button className="w-full flex items-center justify-between p-4 hover:bg-[#FAF8F5] transition-colors border-b border-[#F0EDE7]">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#6B6B6B]" />
                <span className="text-[#2D2D2D]">Политика приватности</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#A0A0A0]" />
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-[#FAF8F5] transition-colors">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#6B6B6B]" />
                <span className="text-[#2D2D2D]">Условия использования</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#A0A0A0]" />
            </button>
          </div>
        </div>

        {/* App version */}
        <div className="text-center text-[#A0A0A0]">
          Версия 1.0.0
        </div>
      </div>
    </div>
  );
}
