import { useState } from 'react';
import { ArrowLeft, Coffee, User, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface RegistrationProps {
  onRegister: (name: string, phone: string) => void;
  onLogin: (phone: string) => boolean;
  onBack: () => void;
}

export function Registration({ onRegister, onLogin, onBack }: RegistrationProps) {
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phone.trim()) {
      setError('Phone number is required');
      return;
    }

    if (isLoginMode) {
      const success = onLogin(phone);
      if (!success) {
        setError('Phone number not found. Please register first.');
      }
    } else {
      if (!name.trim()) {
        setError('Name is required');
        return;
      }
      onRegister(name, phone);
    }
  };

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    
    // Format as XXX-XXX-XXXX
    if (digits.length >= 6) {
      return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
    } else if (digits.length >= 3) {
      return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    }
    return digits;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
  };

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
              <h1 className="text-2xl font-bold">Kofe Mofe</h1>
              <p className="text-amber-100 text-sm">
                {isLoginMode ? 'Welcome back!' : 'Join the loyalty program'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <Card className="p-8 bg-white shadow-lg">
          <div className="text-center mb-6">
            <div className="text-4xl mb-3">
              {isLoginMode ? '👋' : '☕'}
            </div>
            <h2 className="text-2xl font-bold text-amber-800 mb-2">
              {isLoginMode ? 'Welcome Back' : 'Get Started'}
            </h2>
            <p className="text-amber-600">
              {isLoginMode 
                ? 'Enter your phone number to continue' 
                : 'Create your coffee loyalty account'
              }
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLoginMode && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-amber-800">Your Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-amber-400" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 border-amber-200 focus:border-amber-400"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-amber-800">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-4 h-4 text-amber-400" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="XXX-XXX-XXXX"
                  value={phone}
                  onChange={handlePhoneChange}
                  className="pl-10 border-amber-200 focus:border-amber-400"
                  maxLength={12}
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-3 rounded-xl"
            >
              {isLoginMode ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {isLoginMode ? "Don't have an account?" : 'Already have an account?'}
            </p>
            <Button
              variant="ghost"
              onClick={() => {
                setIsLoginMode(!isLoginMode);
                setError('');
                setName('');
                setPhone('');
              }}
              className="text-amber-600 hover:text-amber-700 hover:bg-amber-50"
            >
              {isLoginMode ? 'Create Account' : 'Sign In'}
            </Button>
          </div>
        </Card>

        {/* Benefits Card */}
        <Card className="mt-6 p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
          <h3 className="font-bold text-amber-800 mb-3">Why join Kofe Mofe?</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span className="text-amber-700">Get every 7th coffee free</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span className="text-amber-700">Track your coffee journey</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span className="text-amber-700">Never lose your punch card</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}