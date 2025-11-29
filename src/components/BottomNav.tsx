import { Home, ShoppingBag, Handshake, MapPin, User } from 'lucide-react';
import type { Screen } from '../App';

interface BottomNavProps {
  currentScreen: Screen;
  navigate: (screen: Screen) => void;
}

const navItems = [
  { id: 'main' as Screen, icon: Home, label: 'Домой' },
  { id: 'marketplace' as Screen, icon: ShoppingBag, label: 'Маркет' },
  { id: 'tasks' as Screen, icon: Handshake, label: 'Поручения' },
  { id: 'recommendations' as Screen, icon: MapPin, label: 'Места' },
  { id: 'profile' as Screen, icon: User, label: 'Профиль' },
];

export function BottomNav({ currentScreen, navigate }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#F0EDE7] shadow-lg max-w-md mx-auto">
      <div className="flex items-center justify-around px-2 py-2 safe-area-bottom">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                isActive
                  ? 'bg-[#F0EDE7] text-[#8B7B6A]'
                  : 'text-[#A0A0A0] hover:text-[#6B6B6B]'
              }`}
            >
              <Icon className="w-6 h-6" strokeWidth={isActive ? 2 : 1.5} />
              <span className={`text-xs ${isActive ? '' : ''}`}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
