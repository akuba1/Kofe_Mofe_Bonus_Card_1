import { useState, useEffect } from 'react';
import { Home } from './components/Home';
import { Registration } from './components/Registration';
import { PurchaseMarking } from './components/PurchaseMarking';
import { AdminPanel } from './components/AdminPanel';

export interface User {
  id: string;
  name: string;
  phone: string;
  purchases: number;
  pendingPurchases: number;
  isAdmin?: boolean;
}

export interface PendingPurchase {
  id: string;
  userId: string;
  userName: string;
  timestamp: Date;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'register' | 'purchase' | 'admin'>('home');
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Admin',
      phone: '0000000000',
      purchases: 0,
      pendingPurchases: 0,
      isAdmin: true
    }
  ]);
  const [pendingPurchases, setPendingPurchases] = useState<PendingPurchase[]>([]);

  // Check for existing user session
  useEffect(() => {
    const savedUser = localStorage.getItem('kofe-mofe-user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      const updatedUser = users.find(u => u.id === user.id) || user;
      setCurrentUser(updatedUser);
    }
  }, [users]);

  const registerUser = (name: string, phone: string) => {
    const newUser: User = {
      id: Date.now().toString(),
      name,
      phone,
      purchases: 0,
      pendingPurchases: 0
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    localStorage.setItem('kofe-mofe-user', JSON.stringify(newUser));
    setCurrentScreen('home');
  };

  const loginUser = (phone: string) => {
    const user = users.find(u => u.phone === phone);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('kofe-mofe-user', JSON.stringify(user));
      setCurrentScreen('home');
      return true;
    }
    return false;
  };

  const markPurchase = () => {
    if (!currentUser) return;
    
    const purchase: PendingPurchase = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userName: currentUser.name,
      timestamp: new Date()
    };
    
    setPendingPurchases(prev => [...prev, purchase]);
    
    setUsers(prev => prev.map(user => 
      user.id === currentUser.id 
        ? { ...user, pendingPurchases: user.pendingPurchases + 1 }
        : user
    ));
    
    setCurrentScreen('home');
  };

  const confirmPurchase = (purchaseId: string) => {
    const purchase = pendingPurchases.find(p => p.id === purchaseId);
    if (!purchase) return;

    setPendingPurchases(prev => prev.filter(p => p.id !== purchaseId));
    
    setUsers(prev => prev.map(user => 
      user.id === purchase.userId 
        ? { 
            ...user, 
            purchases: user.purchases + 1,
            pendingPurchases: user.pendingPurchases - 1
          }
        : user
    ));
  };

  const rejectPurchase = (purchaseId: string) => {
    const purchase = pendingPurchases.find(p => p.id === purchaseId);
    if (!purchase) return;

    setPendingPurchases(prev => prev.filter(p => p.id !== purchaseId));
    
    setUsers(prev => prev.map(user => 
      user.id === purchase.userId 
        ? { ...user, pendingPurchases: user.pendingPurchases - 1 }
        : user
    ));
  };

  const claimFreeCoffee = () => {
    if (!currentUser || currentUser.purchases < 6) return;
    
    setUsers(prev => prev.map(user => 
      user.id === currentUser.id 
        ? { ...user, purchases: 0 }
        : user
    ));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('kofe-mofe-user');
    setCurrentScreen('home');
  };

  // Update current user when users array changes
  useEffect(() => {
    if (currentUser) {
      const updatedUser = users.find(u => u.id === currentUser.id);
      if (updatedUser) {
        setCurrentUser(updatedUser);
      }
    }
  }, [users, currentUser?.id]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'register':
        return (
          <Registration 
            onRegister={registerUser}
            onLogin={loginUser}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'purchase':
        return (
          <PurchaseMarking 
            onMarkPurchase={markPurchase}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'admin':
        return (
          <AdminPanel 
            pendingPurchases={pendingPurchases}
            onConfirm={confirmPurchase}
            onReject={rejectPurchase}
            onBack={() => setCurrentScreen('home')}
          />
        );
      default:
        return (
          <Home 
            user={currentUser}
            onNavigate={setCurrentScreen}
            onClaimFreeCoffee={claimFreeCoffee}
            onLogout={logout}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-brown-50">
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl">
        {renderScreen()}
      </div>
    </div>
  );
}