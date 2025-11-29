import { useState } from 'react';
import { Onboarding } from './components/Onboarding';
import { ChooseComplex } from './components/ChooseComplex';
import { MainPage } from './components/MainPage';
import { Marketplace } from './components/Marketplace';
import { ProductCard } from './components/ProductCard';
import { Tasks } from './components/Tasks';
import { CreateTask } from './components/CreateTask';
import { Recommendations } from './components/Recommendations';
import { PlacePage } from './components/PlacePage';
import { AddReview } from './components/AddReview';
import { Profile } from './components/Profile';
import { Chat } from './components/Chat';
import { Settings } from './components/Settings';
import { BottomNav } from './components/BottomNav';

export type Screen = 
  | 'onboarding' 
  | 'choose-complex' 
  | 'main' 
  | 'marketplace' 
  | 'product' 
  | 'tasks' 
  | 'create-task'
  | 'recommendations'
  | 'place'
  | 'add-review'
  | 'profile'
  | 'chat'
  | 'settings';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<number | null>(null);
  const [chatWith, setChatWith] = useState<string | null>(null);

  const navigate = (screen: Screen, data?: any) => {
    if (screen === 'product' && data?.productId !== undefined) {
      setSelectedProduct(data.productId);
    }
    if (screen === 'place' && data?.placeId !== undefined) {
      setSelectedPlace(data.placeId);
    }
    if (screen === 'chat' && data?.userName) {
      setChatWith(data.userName);
    }
    setCurrentScreen(screen);
  };

  const showBottomNav = ['main', 'marketplace', 'tasks', 'recommendations', 'profile'].includes(currentScreen);

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-safe">
      <div className="max-w-md mx-auto bg-white min-h-screen relative">
        {currentScreen === 'onboarding' && <Onboarding onComplete={() => navigate('choose-complex')} />}
        {currentScreen === 'choose-complex' && <ChooseComplex onComplete={() => navigate('main')} />}
        {currentScreen === 'main' && <MainPage navigate={navigate} />}
        {currentScreen === 'marketplace' && <Marketplace navigate={navigate} />}
        {currentScreen === 'product' && <ProductCard productId={selectedProduct} navigate={navigate} />}
        {currentScreen === 'tasks' && <Tasks navigate={navigate} />}
        {currentScreen === 'create-task' && <CreateTask navigate={navigate} />}
        {currentScreen === 'recommendations' && <Recommendations navigate={navigate} />}
        {currentScreen === 'place' && <PlacePage placeId={selectedPlace} navigate={navigate} />}
        {currentScreen === 'add-review' && <AddReview placeId={selectedPlace} navigate={navigate} />}
        {currentScreen === 'profile' && <Profile navigate={navigate} />}
        {currentScreen === 'chat' && <Chat userName={chatWith} navigate={navigate} />}
        {currentScreen === 'settings' && <Settings navigate={navigate} />}
        
        {showBottomNav && <BottomNav currentScreen={currentScreen} navigate={navigate} />}
      </div>
    </div>
  );
}
