import React from 'react';
import { Card, CardContent } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Badge } from '@/src/components/ui/badge';
import { Download, Search, Filter, Plus, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { format } from 'date-fns';

const txData = [
  { id: 'tx-001', ref: 'MNP-902341X', agent: 'Chinedu Eze', type: 'WITHDRAWAL', amount: 20000, fee: 100, cashImpact: 20000, status: 'APPROVED', time: '10:02 AM' },
  { id: 'tx-002', ref: 'MNP-902342X', agent: 'Ahmad Ibrahim', type: 'WITHDRAWAL', amount: 5000, fee: 100, cashImpact: 5000, status: 'APPROVED', time: '09:45 AM' },
  { id: 'tx-003', ref: 'MNP-902343X', agent: 'Grace Ojo', type: 'DEPOSIT', amount: 15000, fee: 200, cashImpact: -15000, status: 'APPROVED', time: '09:30 AM' },
  { id: 'tx-004', ref: 'MNP-902344X', agent: 'Ahmad Ibrahim', type: 'WITHDRAWAL', amount: 10000, fee: 100, cashImpact: 10000, status: 'APPROVED', time: '09:15 AM' },
  { id: 'tx-005', ref: 'MNP-902345X', agent: 'Fatima Musa', type: 'TRANSFER', amount: 50000, fee: 50, cashImpact: 0, status: 'APPROVED', time: '08:45 AM' },
  { id: 'tx-006', ref: 'MNP-902346X', agent: 'Chinedu Eze', type: 'WITHDRAWAL', amount: 15000, fee: 100, cashImpact: 15000, status: 'DISPUTED', time: '08:12 AM' },
  { id: 'tx-007', ref: 'MNP-902347X', agent: 'Grace Ojo', type: 'WITHDRAWAL', amount: 5000, fee: 100, cashImpact: 0, status: 'DECLINED', time: '07:55 AM' },
];

export default function TransactionsList() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="space-y-12">
      <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-white/10 pb-8">
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-[0.3em] text-indigo-400 font-bold mb-2">Project Identity</p>
          <h1 className="text-2xl font-light tracking-tight text-white uppercase">TRANSACTIONS_LEDGER</h1>
          <p className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/40 mt-1">REALTIME WEBHOOK STREAM</p>
        </div>
        <div className="flex items-center space-x-4">
          <input type="date" className="text-[10px] font-mono tracking-widest uppercase border border-white/10 bg-transparent text-white focus:outline-none py-2 px-4" defaultValue={format(new Date(), 'yyyy-MM-dd')} />
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" /> Export
          </Button>
          <Button variant="outline" className="gap-2">
            <Plus className="w-4 h-4" /> Add Manual
          </Button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4 border-b border-white/10 pb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-white/40" />
          <Input type="text" placeholder="QUERY RRN, REF..." className="pl-10" />
        </div>
        <div className="flex gap-4">
          <select className="text-[10px] font-mono tracking-widest uppercase border border-white/10 bg-transparent text-white focus:outline-none py-2 px-4 w-40">
            <option className="bg-[#050505]">ALL_TYPES</option>
            <option className="bg-[#050505]">WITHDRAWAL</option>
            <option className="bg-[#050505]">DEPOSIT</option>
            <option className="bg-[#050505]">TRANSFER</option>
          </select>
          <select className="text-[10px] font-mono tracking-widest uppercase border border-white/10 bg-transparent text-white focus:outline-none py-2 px-4 w-40">
            <option className="bg-[#050505]">ALL_STATUS</option>
            <option className="bg-[#050505]">APPROVED</option>
            <option className="bg-[#050505]">DECLINED</option>
            <option className="bg-[#050505]">DISPUTED</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
        <div className="bg-transparent border border-white/10 p-6 flex flex-col justify-center">
          <p className="text-[9px] uppercase tracking-widest font-bold text-white/40 mb-2">Total Volume</p>
          <p className="text-2xl font-light tracking-tight text-white">{formatCurrency(120000)}</p>
        </div>
        <div className="bg-transparent border border-white/10 p-6 flex flex-col justify-center">
          <p className="text-[9px] uppercase tracking-widest font-bold text-white/40 mb-2">Transactions</p>
          <p className="text-2xl font-light tracking-tight text-white">1,240</p>
        </div>
        <div className="bg-transparent border border-white/10 p-6 flex flex-col justify-center">
          <p className="text-[9px] uppercase tracking-widest font-bold text-red-500 mb-2">Withdrawals (Count)</p>
          <p className="text-2xl font-light tracking-tight text-white">954</p>
        </div>
        <div className="bg-transparent border border-white/10 p-6 flex flex-col justify-center">
          <p className="text-[9px] uppercase tracking-widest font-bold text-green-500 mb-2">Deposits (Count)</p>
          <p className="text-2xl font-light tracking-tight text-white">286</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#050505] text-white/50 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Reference</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Agent</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Type</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Amount & Fee</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Cash impact</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Status</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Time</th>
                  <th className="px-6 py-4 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-transparent">
                {txData.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-5">
                      <span className="font-mono text-[10px] tracking-widest border border-white/10 bg-white/5 px-2 py-1 text-white cursor-pointer hover:bg-white/10 transition">
                        {tx.ref}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                         <span className="font-bold text-[10px] tracking-widest uppercase text-white group-hover:text-indigo-400 transition-colors">{tx.agent}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className={`p-1 border ${
                          tx.type === 'WITHDRAWAL' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 
                          tx.type === 'DEPOSIT' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 
                          'bg-indigo-500/10 border-indigo-500/20 text-indigo-500'
                        }`}>
                          {tx.type === 'WITHDRAWAL' ? <ArrowDownRight className="w-3 h-3" /> : 
                           tx.type === 'DEPOSIT' ? <ArrowUpRight className="w-3 h-3" /> : 
                           <Activity className="w-3 h-3" />}
                        </div>
                        <span className="text-[9px] font-mono tracking-widest uppercase text-white/60">{tx.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="font-mono text-sm tracking-widest text-white">{formatCurrency(tx.amount)}</div>
                      <div className="text-[9px] font-mono tracking-widest text-white/40 mt-1 uppercase">FEE: {formatCurrency(tx.fee)}</div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`font-mono text-sm tracking-widest ${tx.cashImpact > 0 ? 'text-red-500' : tx.cashImpact < 0 ? 'text-green-500' : 'text-white/50'}`}>
                        {tx.cashImpact > 0 ? '+' : ''}{tx.cashImpact === 0 ? '-' : formatCurrency(tx.cashImpact)}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      {tx.status === 'APPROVED' ? <Badge variant="success">Approved</Badge> : 
                       tx.status === 'DECLINED' ? <Badge variant="destructive">Declined</Badge> :
                       <Badge variant="warning">Disputed</Badge>}
                    </td>
                    <td className="px-6 py-5 text-white/50 font-mono text-[9px] uppercase tracking-widest">
                      {tx.time}
                    </td>
                    <td className="px-6 py-5 text-right">
                       <Button variant="ghost" size="sm">Details</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6 border-t border-white/5 flex justify-between items-center bg-transparent">
             <p className="text-[9px] font-mono tracking-widest uppercase text-white/40">Showing 1 to 7 of 1,240 records</p>
             <div className="flex gap-2">
               <Button variant="outline" size="sm" disabled>Prev</Button>
               <Button variant="outline" size="sm">Next</Button>
             </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
