import { useState } from 'react';
import { Dashboard } from './Dashboard';
import { AdminDashboard } from './AdminDashboard';

export function VirtusApp() {
  const [isAdmin, setIsAdmin] = useState(false);

  if (isAdmin) {
    return <AdminDashboard onBack={() => setIsAdmin(false)} />;
  }

  return <Dashboard onAdminLogin={() => setIsAdmin(true)} />;
}
