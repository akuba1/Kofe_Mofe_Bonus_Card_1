import { Coffee, User, Settings, Gift } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { CoffeeProgress } from './CoffeeProgress';
import type { User as UserType } from '../App';

interface HomeProps {
  user: UserType | null;
  onNavigate: (screen: 'register' | 'purchase' | 'admin') => void;
  onClaimFreeCoffee: () => void;
  onLogout: () => void;
}

export function Home({ user, onNavigate, onClaimFreeCoffee, onLogout }: HomeProps) {
  const canClaimFree = user && user.purchases >= 6;
  const hasFreeCoffee = user && user.purchases >= 6;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-orange-100 to-amber-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Kofe Mofe</h1>
              <p className="text-amber-100 text-sm">Your coffee loyalty card</p>
            </div>
          </div>
          
          {user && (
            <div className="flex items-center gap-2">
              {user.isAdmin && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate('admin')}
                  className="text-white hover:bg-white/20"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={onLogout}
                className="text-white hover:bg-white/20"
              >
                <User className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>

        {user && (
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-sm text-amber-100">Welcome back!</p>
            <p className="text-lg font-medium">{user.name}</p>
          </div>
        )}
      </div>

      <div className="p-6 space-y-6">
        {user ? (
          <>
            {/* Coffee Progress */}
            <CoffeeProgress 
              purchases={user.purchases}
              pendingPurchases={user.pendingPurchases}
            />

            {/* Status Card */}
            <Card className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
              <div className="text-center space-y-3">
                {hasFreeCoffee ? (
                  <>
                    <div className="text-6xl mb-2">🎉</div>
                    <h3 className="text-xl font-bold text-amber-800">
                      Congratulations!
                    </h3>
                    <p className="text-amber-700">
                      You've earned a free coffee!
                    </p>
                    <Button
                      onClick={onClaimFreeCoffee}
                      className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-8 py-3 rounded-full"
                    >
                      <Gift className="w-4 h-4 mr-2" />
                      Claim Free Coffee
                    </Button>
                  </>
                ) : (
                  <>
                    <h3 className="text-lg font-medium text-amber-800">
                      Coffee Progress
                    </h3>
                    <p className="text-amber-700">
                      You bought {user.purchases} coffee{user.purchases !== 1 ? 's' : ''}
                      {user.pendingPurchases > 0 && (
                        <span className="text-orange-600">
                          {' '}(+{user.pendingPurchases} pending)
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-amber-600">
                      {6 - user.purchases} more to get a free one!
                    </p>
                  </>
                )}
              </div>
            </Card>

            {/* Action Button */}
            {!hasFreeCoffee && (
              <Button
                onClick={() => onNavigate('purchase')}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-4 rounded-2xl"
                size="lg"
              >
                <Coffee className="w-5 h-5 mr-2" />
                Mark New Purchase
              </Button>
            )}
          </>
        ) : (
          <>
            {/* Welcome Card */}
            <Card className="p-8 text-center bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
              <div className="text-6xl mb-4">☕</div>
              <h2 className="text-2xl font-bold text-amber-800 mb-3">
                Welcome to Kofe Mofe!
              </h2>
              <p className="text-amber-700 mb-6">
                Your digital coffee loyalty card. Buy 6 coffees, get the 7th one free!
              </p>
              <Button
                onClick={() => onNavigate('register')}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-8 py-3 rounded-full"
              >
                Get Started
              </Button>
            </Card>

            {/* How it works */}
            <Card className="p-6">
              <h3 className="font-bold mb-4 text-amber-800">How it works:</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <div className="bg-amber-100 text-amber-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">1</div>
                  <p className="text-gray-600">Scan the QR code after your coffee purchase</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-amber-100 text-amber-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">2</div>
                  <p className="text-gray-600">Mark your purchase in the app</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-amber-100 text-amber-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">3</div>
                  <p className="text-gray-600">Barista confirms your purchase</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-amber-100 text-amber-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">4</div>
                  <p className="text-gray-600">Get your 7th coffee free!</p>
                </div>
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}