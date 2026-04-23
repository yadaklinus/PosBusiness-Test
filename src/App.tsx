import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './components/layout/AuthLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import Login from './pages/auth/Login';
import MainDashboard from './pages/dashboard/MainDashboard';
import AgentsList from './pages/dashboard/AgentsList';
import AddAgent from './pages/dashboard/AddAgent';
import TransactionsList from './pages/dashboard/TransactionsList';
import WebhookSettings from './pages/settings/WebhookSettings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Login />} />
          <Route path="/forgot-password" element={<Login />} />
        </Route>

        {/* Dashboard Routes */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<MainDashboard />} />
          <Route path="/agents" element={<AgentsList />} />
          <Route path="/agents/new" element={<AddAgent />} />
          <Route path="/ledger" element={<div className="p-8">Live Ledger (Coming Soon)</div>} />
          <Route path="/transactions" element={<TransactionsList />} />
          <Route path="/settlements" element={<div className="p-8">Settlements (Coming Soon)</div>} />
          <Route path="/disputes" element={<div className="p-8">Disputes (Coming Soon)</div>} />
          <Route path="/terminals" element={<div className="p-8">Terminals (Coming Soon)</div>} />
          <Route path="/reports" element={<div className="p-8">Reports (Coming Soon)</div>} />
          <Route path="/notifications" element={<div className="p-8">Notifications (Coming Soon)</div>} />
          <Route path="/settings/webhook" element={<WebhookSettings />} />
          <Route path="/settings/*" element={<div className="p-8">Settings (Coming Soon)</div>} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
