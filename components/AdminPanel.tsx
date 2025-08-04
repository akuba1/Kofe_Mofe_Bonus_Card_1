import { ArrowLeft, Check, X, Clock, User } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import type { PendingPurchase } from '../App';

interface AdminPanelProps {
  pendingPurchases: PendingPurchase[];
  onConfirm: (purchaseId: string) => void;
  onReject: (purchaseId: string) => void;
  onBack: () => void;
}

export function AdminPanel({ pendingPurchases, onConfirm, onReject, onBack }: AdminPanelProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-700 to-gray-700 text-white p-6 rounded-b-3xl shadow-lg">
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
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Admin Panel</h1>
              <p className="text-slate-200 text-sm">Confirm customer purchases</p>
            </div>
          </div>
        </div>

        {pendingPurchases.length > 0 && (
          <div className="bg-white/10 rounded-xl p-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-orange-500 text-white">
                {pendingPurchases.length}
              </Badge>
              <span className="text-sm">
                {pendingPurchases.length === 1 ? 'purchase' : 'purchases'} pending confirmation
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 space-y-4">
        {pendingPurchases.length === 0 ? (
          <Card className="p-8 text-center bg-white shadow-lg">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">All Caught Up!</h3>
            <p className="text-gray-600">
              No pending purchases to review at the moment.
            </p>
          </Card>
        ) : (
          <>
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Pending Confirmations</h2>
              <p className="text-gray-600 text-sm">
                Review and confirm customer coffee purchases
              </p>
            </div>

            {pendingPurchases.map((purchase) => (
              <Card key={purchase.id} className="p-4 bg-white shadow-lg border-l-4 border-orange-400">
                <div className="space-y-4">
                  {/* Customer Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-orange-100 p-2 rounded-full">
                        <User className="w-4 h-4 text-orange-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{purchase.userName}</p>
                        <p className="text-sm text-gray-500">Customer</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-orange-300 text-orange-600">
                      <Clock className="w-3 h-3 mr-1" />
                      Pending
                    </Badge>
                  </div>

                  {/* Purchase Details */}
                  <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Purchase Time:</span>
                      <span className="font-medium text-gray-800">
                        {formatTime(purchase.timestamp)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium text-gray-800">
                        {formatDate(purchase.timestamp)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Item:</span>
                      <span className="font-medium text-gray-800">Coffee ☕</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button
                      onClick={() => onConfirm(purchase.id)}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Confirm
                    </Button>
                    <Button
                      onClick={() => onReject(purchase.id)}
                      variant="outline"
                      className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </>
        )}

        {/* Instructions Card */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="text-center">
            <h4 className="font-medium text-blue-800 mb-2">Quick Guide</h4>
            <div className="text-sm text-blue-600 space-y-1">
              <p>✅ <strong>Confirm</strong> if the customer actually bought coffee</p>
              <p>❌ <strong>Reject</strong> if the purchase seems incorrect</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}