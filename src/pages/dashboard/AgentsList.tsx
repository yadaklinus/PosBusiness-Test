import React from 'react';
import { Card, CardContent } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Badge } from '@/src/components/ui/badge';
import { Plus, Search, Filter, MoreHorizontal, User, ShieldAlert } from 'lucide-react';
import { format } from 'date-fns';

const agentData = [
  { id: 1, name: 'Ahmad Ibrahim', code: 'AGT-001', phone: '08012345678', cash: 450000, terminals: 2, lastActive: '2 min ago', status: 'ACTIVE' },
  { id: 2, name: 'Grace Ojo', code: 'AGT-002', phone: '08023456789', cash: 120000, terminals: 1, lastActive: '15 min ago', status: 'ACTIVE' },
  { id: 3, name: 'Chinedu Eze', code: 'AGT-003', phone: '08034567890', cash: 850000, terminals: 3, lastActive: 'just now', status: 'ACTIVE' },
  { id: 4, name: 'Fatima Musa', code: 'AGT-004', phone: '08045678901', cash: 32000, terminals: 1, lastActive: '1 hr ago', status: 'ACTIVE' },
  { id: 5, name: 'Taiwo Adeyemi', code: 'AGT-005', phone: '08056789012', cash: 0, terminals: 1, lastActive: '2 days ago', status: 'SUSPENDED' },
];

export default function AgentsList() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="space-y-12">
      <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-white/10 pb-8">
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-[0.3em] text-indigo-400 font-bold mb-2">Project Identity</p>
          <h1 className="text-2xl font-light tracking-tight text-white uppercase">AGENTS_NETWORK</h1>
          <p className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/40 mt-1">5 ACTIVES IN NETWORK</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative w-64 hidden sm:block">
            <Search className="absolute left-3 top-3 h-4 w-4 text-white/40" />
            <Input type="text" placeholder="QUERY AGENTS..." className="pl-10" />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" /> Filter
          </Button>
          <Button variant="primary" className="gap-2">
            <Plus className="w-4 h-4" /> Add Agent
          </Button>
        </div>
      </header>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#050505] text-white/50 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Agent</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Agent code</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Cash at hand</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Terminals</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Last active</th>
                  <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Status</th>
                  <th className="px-6 py-4 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-transparent">
                {agentData.map((agent) => (
                  <tr key={agent.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white/5 border border-white/10 flex flex-col items-center justify-center text-white/60 font-mono text-[11px] relative">
                          {agent.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-bold text-[10px] tracking-widest uppercase text-white group-hover:text-indigo-400 transition-colors">{agent.name}</div>
                          <div className="text-white/40 font-mono text-[9px] mt-1 tracking-widest">{agent.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-mono text-[10px] bg-white/5 px-2 py-1 border border-white/10 text-white uppercase tracking-widest">
                        {agent.code}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`font-mono font-bold tracking-widest ${agent.cash > 500000 ? 'text-amber-500' : 'text-white'}`}>
                        {formatCurrency(agent.cash)}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center justify-center w-6 h-6 border border-white/10 bg-transparent text-white text-[10px] font-mono">
                        {agent.terminals}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-white/50 font-mono text-[9px] uppercase tracking-widest">
                      {agent.lastActive}
                    </td>
                    <td className="px-6 py-5">
                      {agent.status === 'ACTIVE' ? (
                        <Badge variant="success">Active</Badge>
                      ) : (
                        <Badge variant="destructive" className="gap-2">
                          <ShieldAlert className="w-3 h-3" /> Suspended
                        </Badge>
                      )}
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-4">
                        {agent.cash > 0 && (
                          <Button variant="outline" size="sm" className="hidden sm:inline-flex">
                            Settle
                          </Button>
                        )}
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-white/50">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
