import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { ArrowLeft, Save } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AddAgent() {
  return (
    <div className="space-y-8 sm:space-y-12 max-w-4xl">
      <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-white/10 pb-6 sm:pb-8">
        <div className="space-y-1">
          <Link to="/agents" className="inline-flex items-center text-[10px] uppercase font-bold tracking-widest text-white/40 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-3 h-3 mr-2" /> Back to Agents
          </Link>
          <p className="text-[10px] uppercase tracking-[0.3em] text-indigo-400 font-bold mb-2">Agent Network</p>
          <h1 className="text-xl sm:text-2xl font-light tracking-tight text-white uppercase">ADD_NEW_AGENT</h1>
        </div>
        <div className="flex items-center pt-2 sm:pt-0">
          <Button variant="primary" className="gap-2 w-full sm:w-auto">
            <Save className="w-4 h-4" /> Save Record
          </Button>
        </div>
      </header>

      <form className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="e.g. Ahmad" />
              </div>
              <div className="space-y-3">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="e.g. Ibrahim" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="080XXXXXXXX" />
              </div>
              <div className="space-y-3">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="agent@example.com (Optional)" />
              </div>
            </div>
            <div className="space-y-3">
              <Label htmlFor="address">Location / Address</Label>
              <Input id="address" placeholder="e.g. Stall 4, Oshodi Market" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Identity Verification</CardTitle>
            <p className="text-[9px] uppercase tracking-widest font-mono text-white/40 mt-2">STORED ENCRYPTED. USED FOR DISPUTE RESOLUTION.</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="nin">National ID Number (NIN)</Label>
                <Input id="nin" placeholder="11-DIGIT NIN" maxLength={11} className="font-mono tracking-widest" />
              </div>
              <div className="space-y-3">
                <Label htmlFor="bvn">Bank Verification Number (BVN)</Label>
                <Input id="bvn" placeholder="11-DIGIT BVN" maxLength={11} className="font-mono tracking-widest" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Banking Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="bankName">Bank Name</Label>
                <select id="bankName" className="flex h-10 w-full rounded-none border border-white/10 bg-[#050505] px-4 py-2 text-sm font-mono text-[#F5F5F5] transition-colors focus-visible:outline-none focus-visible:border-indigo-500 focus-visible:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50">
                  <option className="bg-[#050505]">SELECT_BANK</option>
                  <option className="bg-[#050505]">Moniepoint MFB</option>
                  <option className="bg-[#050505]">Opay</option>
                  <option className="bg-[#050505]">GTBank</option>
                  <option className="bg-[#050505]">Zenith Bank</option>
                  <option className="bg-[#050505]">First Bank</option>
                </select>
              </div>
              <div className="space-y-3">
                <Label htmlFor="accountNumber">Account Number</Label>
                <Input id="accountNumber" placeholder="10-DIGIT ACCOUNT" maxLength={10} className="font-mono tracking-widest" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="flex justify-end gap-4 pb-10">
          <Button variant="outline" type="button">Cancel</Button>
          <Button variant="primary" type="submit" className="gap-2"><Save className="w-4 h-4"/> Save Record</Button>
        </div>
      </form>
    </div>
  );
}
