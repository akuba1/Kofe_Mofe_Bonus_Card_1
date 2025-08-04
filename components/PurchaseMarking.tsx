import { useState } from 'react';
import { ArrowLeft, Coffee, Check, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface PurchaseMarkingProps {
  onMarkPurchase: () => void;
  onBack: () => void;
}

export function PurchaseMarking({ onMarkPurchase, onBack }: PurchaseMarkingProps) {
  const [isMarked, setIsMarked] = useState(false);

  const handleMarkPurchase = () => {
    setIsMarked(true);
    onMarkPurchase();
    
    // Auto-navigate back after a short delay
    setTimeout(() => {
      onBack();
    }, 2000);
  };

  if (isMarked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-100 via-emerald-100 to-green-50 flex items-center justify-center p-6">
        <Card className="p-8 text-center bg-white shadow-lg max-w-sm w-full">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-green-800 mb-3">
            Purchase Marked!
          </h2>
          <p className="text-green-600 mb-4">
            Your coffee purchase has been submitted and is waiting for barista confirmation.
          </p>
          <div className="flex items-center justify-center gap-2 text-orange-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Pending confirmation</span>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-orange-100 to-amber-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-white hover:bg-white/20 p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Mark Purchase</h1>
              <p className="text-amber-100 text-sm">Add your coffee to the loyalty card</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Instructions Card */}
        <Card className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
          <div className="text-center space-y-3">
            <div className="text-3xl">📱</div>
            <h3 className="font-bold text-blue-800">QR Code Scanned!</h3>
            <p className="text-blue-600 text-sm">
              You've successfully scanned the QR code after your coffee purchase.
            </p>
          </div>
        </Card>

        {/* Purchase Details */}
        <Card className="p-6 bg-white shadow-lg">
          <div className="text-center space-y-4">
            <div className="text-5xl mb-2">☕</div>
            <h2 className="text-2xl font-bold text-amber-800">
              Coffee Purchase
            </h2>
            <p className="text-amber-600">
              Confirm that you just bought a coffee from this location.
            </p>
            
            <div className="bg-amber-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-amber-700">Location:</span>
                <span className="font-medium text-amber-800">Kofe Mofe Café</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-amber-700">Date:</span>
                <span className="font-medium text-amber-800">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-amber-700">Time:</span>
                <span className="font-medium text-amber-800">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Confirmation Button */}
        <Card className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="font-bold text-amber-800 mb-2">Ready to mark your purchase?</h3>
              <p className="text-amber-600 text-sm">
                This will add one stamp to your loyalty card and notify the barista for confirmation.
              </p>
            </div>
            
            <Button
              onClick={handleMarkPurchase}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-4 rounded-2xl"
              size="lg"
            >
              <Check className="w-5 h-5 mr-2" />
              Confirm Coffee Purchase
            </Button>
          </div>
        </Card>

        {/* Info Card */}
        <Card className="p-4 bg-gray-50">
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              💡 After confirmation by the barista, this purchase will be added to your loyalty card.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}