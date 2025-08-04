import { Card } from './ui/card';

interface CoffeeProgressProps {
  purchases: number;
  pendingPurchases: number;
}

export function CoffeeProgress({ purchases, pendingPurchases }: CoffeeProgressProps) {
  const totalSlots = 7;
  const confirmedCups = Math.min(purchases, 6);
  const pendingCups = Math.min(pendingPurchases, 6 - confirmedCups);
  const freeCoffeeSlot = 6;

  const renderCoffeeSlot = (index: number) => {
    const isFreeCoffeeSlot = index === freeCoffeeSlot;
    const isConfirmed = index < confirmedCups;
    const isPending = index >= confirmedCups && index < confirmedCups + pendingCups;
    const isEmpty = !isConfirmed && !isPending;

    let bgColor = 'bg-gray-100';
    let textColor = 'text-gray-300';
    let emoji = '☕';

    if (isFreeCoffeeSlot) {
      if (purchases >= 6) {
        bgColor = 'bg-gradient-to-br from-yellow-400 to-orange-400';
        textColor = 'text-white';
        emoji = '🎁';
      } else {
        bgColor = 'bg-gradient-to-br from-yellow-200 to-orange-200';
        textColor = 'text-orange-600';
        emoji = '🎁';
      }
    } else if (isConfirmed) {
      bgColor = 'bg-gradient-to-br from-amber-400 to-orange-400';
      textColor = 'text-white';
    } else if (isPending) {
      bgColor = 'bg-gradient-to-br from-orange-200 to-orange-300';
      textColor = 'text-orange-600';
    }

    return (
      <div
        key={index}
        className={`
          ${bgColor} ${textColor}
          w-12 h-12 rounded-full flex items-center justify-center
          transition-all duration-300 transform
          ${isConfirmed || isPending ? 'scale-105 shadow-md' : 'scale-100'}
          ${purchases >= 6 && isFreeCoffeeSlot ? 'animate-pulse' : ''}
        `}
      >
        <span className="text-lg">{emoji}</span>
      </div>
    );
  };

  return (
    <Card className="p-6 bg-white shadow-lg">
      <div className="text-center mb-4">
        <h3 className="font-bold text-amber-800 mb-1">Your Coffee Card</h3>
        <p className="text-sm text-amber-600">
          {purchases >= 6 ? 'Ready to claim!' : `${confirmedCups}/6 confirmed`}
          {pendingPurchases > 0 && (
            <span className="text-orange-600"> • {pendingPurchases} pending</span>
          )}
        </p>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-4">
        {Array.from({ length: 6 }, (_, i) => renderCoffeeSlot(i))}
      </div>
      
      <div className="flex justify-center">
        <div className="text-center">
          <p className="text-xs text-amber-600 mb-2">FREE COFFEE</p>
          {renderCoffeeSlot(freeCoffeeSlot)}
        </div>
      </div>

      {/* Progress indicator */}
      <div className="mt-4">
        <div className="bg-amber-100 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-amber-400 to-orange-400 h-full transition-all duration-500"
            style={{ 
              width: `${Math.min((confirmedCups / 6) * 100, 100)}%` 
            }}
          />
        </div>
        <div className="flex justify-between text-xs text-amber-600 mt-1">
          <span>0</span>
          <span>6 coffees</span>
        </div>
      </div>
    </Card>
  );
}