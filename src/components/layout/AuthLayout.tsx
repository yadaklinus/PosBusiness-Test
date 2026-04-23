import React from 'react';
import { Outlet } from 'react-router-dom';
import { Landmark } from 'lucide-react';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col justify-center py-12 sm:px-6 lg:px-8 selection:bg-indigo-500">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="flex items-center space-x-3 mb-8 text-white">
          <Landmark className="h-10 w-10 text-indigo-500" />
          <span className="text-2xl font-black tracking-[0.3em] uppercase">POS Ledger</span>
        </div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Outlet />
      </div>
    </div>
  );
}
