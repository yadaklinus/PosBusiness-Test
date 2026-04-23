import React from 'react';
import { Card, CardContent } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import { Banknote, Landmark, Activity, TrendingUp, AlertCircle, ArrowUpRight, ArrowDownRight, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid, YAxis } from 'recharts';

const mockChartData = [
  { day: 'Mon', withdrawals: 400000, deposits: 240000 },
  { day: 'Tue', withdrawals: 300000, deposits: 139800 },
  { day: 'Wed', withdrawals: 200000, deposits: 980000 },
  { day: 'Thu', withdrawals: 278000, deposits: 390800 },
  { day: 'Fri', withdrawals: 189000, deposits: 480000 },
  { day: 'Sat', withdrawals: 239000, deposits: 380000 },
  { day: 'Sun', withdrawals: 349000, deposits: 430000 },
];

const mockAgents = [
  { id: 1, name: 'Ahmad Ibrahim', cash: 450000, status: 'active', initials: 'AI', lastTxType: 'WITHDRAWAL', lastTxTime: '2 min ago' },
  { id: 2, name: 'Grace Ojo', cash: 120000, status: 'active', initials: 'GO', lastTxType: 'DEPOSIT', lastTxTime: '15 min ago' },
  { id: 3, name: 'Chinedu Eze', cash: 850000, status: 'active', initials: 'CE', lastTxType: 'WITHDRAWAL', lastTxTime: 'just now', warning: true },
  { id: 4, name: 'Fatima Musa', cash: 32000, status: 'active', initials: 'FM', lastTxType: 'TRANSFER', lastTxTime: '1 hr ago' },
];

const mockTransactions = [
  { id: 1, agent: 'Chinedu Eze', type: 'WITHDRAWAL', amount: 20000, time: 'just now' },
  { id: 2, agent: 'Ahmad Ibrahim', type: 'WITHDRAWAL', amount: 5000, time: '2 min ago' },
  { id: 3, agent: 'Grace Ojo', type: 'DEPOSIT', amount: 15000, time: '15 min ago' },
  { id: 4, agent: 'Ahmad Ibrahim', type: 'WITHDRAWAL', amount: 10000, time: '22 min ago' },
  { id: 5, agent: 'Fatima Musa', type: 'TRANSFER', amount: 50000, time: '1 hr ago' },
];

export default function MainDashboard() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="space-y-12">
      <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-white/10 pb-8">
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-[0.3em] text-indigo-400 font-bold mb-2">Project Identity</p>
          <h1 className="text-2xl font-light tracking-tight text-white uppercase">DASHBOARD_GOD_VIEW</h1>
        </div>
        <div className="flex items-center space-x-6 text-right">
          <div className="hidden sm:block">
             <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-1">Status Time</p>
             <p className="text-[10px] font-mono text-white tracking-widest">{format(new Date(), 'HH:mm:ss')} // LIVE</p>
          </div>
          <div>
            <select className="text-[10px] font-mono tracking-widest uppercase border border-white/10 rounded-none py-2 px-4 bg-transparent text-white focus:outline-none focus:border-indigo-500">
              <option className="bg-[#050505]">TODAY</option>
              <option className="bg-[#050505]">YESTERDAY</option>
              <option className="bg-[#050505]">LAST_7_DAYS</option>
              <option className="bg-[#050505]">THIS_MONTH</option>
            </select>
          </div>
          <Button variant="outline"><Activity className="w-3 h-3 mr-2"/> Refresh</Button>
        </div>
      </header>

      <div className="bg-amber-500/5 border border-amber-500/20 rounded-none p-4 flex gap-4 items-start">
        <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500 mb-1">Attention Required</h3>
          <p className="text-[11px] font-mono text-amber-500/70">2 open disputes require review. 1 agent has exceeded their cash threshold.</p>
        </div>
        <Button variant="outline" size="sm" className="border-amber-500/30 text-amber-500 hover:bg-amber-500 hover:text-black">
          View Details
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Total Cash in Field</p>
              <Banknote className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <p className="text-3xl font-light tracking-tight text-white">{formatCurrency(1452000)}</p>
            </div>
            <div className="mt-4 text-[10px] uppercase font-bold tracking-widest text-red-500 flex items-center">
              <ArrowDownRight className="w-3 h-3 mr-2" />
              12% higher
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Digital Balance</p>
              <Landmark className="h-4 w-4 text-indigo-500" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <p className="text-3xl font-light tracking-tight text-white">{formatCurrency(3240000)}</p>
            </div>
            <div className="mt-4 text-[10px] uppercase font-bold tracking-widest text-green-500 flex items-center">
              <ArrowUpRight className="w-3 h-3 mr-2" />
              +5% from yesterday
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Today's Txns</p>
              <Activity className="h-4 w-4 text-purple-500" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <p className="text-3xl font-light tracking-tight text-white">412</p>
            </div>
            <div className="mt-4 text-[10px] uppercase font-bold tracking-widest text-green-500 flex items-center">
              <ArrowUpRight className="w-3 h-3 mr-2" />
              +14% from yesterday
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Today's Volume</p>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <p className="text-3xl font-light tracking-tight text-white">{formatCurrency(2850000)}</p>
            </div>
            <div className="mt-4 text-[10px] uppercase font-bold tracking-widest text-green-500 flex items-center">
              <ArrowUpRight className="w-3 h-3 mr-2" />
              +8% from yesterday
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
          <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold border-l-2 border-indigo-500 pl-3">Live Agent Cash Balances</h2>
          <select className="text-[10px] font-mono tracking-widest uppercase border border-white/10 bg-transparent text-white focus:outline-none py-1.5 px-3">
            <option className="bg-[#050505]">HIGHEST_FIRST</option>
            <option className="bg-[#050505]">LOWEST_FIRST</option>
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockAgents.map(agent => (
            <Card key={agent.id} className={agent.warning ? "border-amber-500/50" : ""}>
              <CardContent className="p-6 flex flex-col gap-6">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 border border-white/10 flex flex-col items-center justify-center text-white/60 font-mono text-[11px] relative">
                      {agent.initials}
                      <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-indigo-500 border border-[#050505]"></span>
                    </div>
                    <div>
                      <h4 className="font-bold text-[10px] tracking-widest uppercase text-white">{agent.name}</h4>
                      <p className="text-[9px] font-mono text-white/40 mt-1.5 uppercase tracking-widest">{agent.lastTxTime}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest font-bold text-white/40 mb-2">Cash at Hand</p>
                  <p className={`text-2xl font-light tracking-tight ${agent.warning ? 'text-amber-500' : 'text-white'}`}>
                    {formatCurrency(agent.cash)}
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Button variant="outline" className="w-full text-[9px] h-8">Ledger</Button>
                  <Button variant="primary" className="w-full text-[9px] h-8">Settle</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          <Card>
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold">Live Transaction Feed</h2>
              <Button variant="ghost" size="sm" className="text-indigo-400">View all <ChevronRight className="w-3 h-3 ml-2" /></Button>
            </div>
            <CardContent className="p-0">
              <div className="divide-y divide-white/5">
                {mockTransactions.map((tx) => (
                  <div key={tx.id} className="p-5 flex items-center justify-between hover:bg-white/5 transition-colors group">
                    <div className="flex items-center gap-5">
                      <div className={`p-3 border ${
                        tx.type === 'WITHDRAWAL' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 
                        tx.type === 'DEPOSIT' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 
                        'bg-indigo-500/10 border-indigo-500/20 text-indigo-500'
                      }`}>
                        {tx.type === 'WITHDRAWAL' ? <ArrowDownRight className="w-4 h-4" /> : 
                         tx.type === 'DEPOSIT' ? <ArrowUpRight className="w-4 h-4" /> : 
                         <Activity className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-widest text-white group-hover:text-indigo-400 transition-colors">{tx.agent}</p>
                        <p className="text-[9px] font-mono text-white/40 mt-1.5 uppercase tracking-widest">{tx.type} // {tx.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-mono tracking-widest ${
                        tx.type === 'WITHDRAWAL' ? 'text-red-500' : 
                        tx.type === 'DEPOSIT' ? 'text-green-500' : 
                        'text-white'
                      }`}>
                        {tx.type === 'WITHDRAWAL' ? '+' : tx.type === 'DEPOSIT' ? '-' : ''}
                        {formatCurrency(tx.amount)}
                      </p>
                      <p className="text-[9px] uppercase tracking-widest text-white/40 mt-1.5 font-bold">Cash impact</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-5 space-y-8">
          <Card>
            <div className="p-6 pb-2">
              <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold">Cashflow (7 Days)</h2>
            </div>
            <CardContent>
              <div className="h-64 mt-4 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockChartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff1a" />
                    <XAxis 
                      dataKey="day" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#ffffff66', fontSize: 10, fontFamily: 'monospace' }} 
                      dy={10} 
                    />
                    <Tooltip 
                      cursor={{ fill: '#ffffff0a' }}
                      contentStyle={{ borderRadius: '0px', border: '1px solid #ffffff1a', backgroundColor: '#050505', color: '#fff', fontSize: '12px', fontFamily: 'monospace' }}
                      formatter={(value: number) => [`₦${value.toLocaleString()}`, '']}
                    />
                    <Bar dataKey="withdrawals" name="Withdrawals" fill="#ef4444" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="deposits" name="Deposits" fill="#22c55e" radius={[0, 0, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold">Open Disputes</h2>
              <Badge variant="warning">2 Pending</Badge>
            </div>
            <CardContent className="p-0">
               <div className="divide-y divide-white/5">
                  <div className="p-5 hover:bg-white/5 cursor-pointer transition-colors group">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[10px] font-bold tracking-widest uppercase text-white group-hover:text-amber-500 transition-colors">Debited not dispensed</p>
                      <p className="text-xs font-mono font-bold text-white">{formatCurrency(15000)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-[9px] uppercase tracking-widest font-mono text-white/40">Ahmad Ibrahim // 2 hrs ago</p>
                      <Badge variant="outline" className="text-[8px]">Investigating</Badge>
                    </div>
                  </div>
                  <div className="p-5 hover:bg-white/5 cursor-pointer transition-colors group">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[10px] font-bold tracking-widest uppercase text-white group-hover:text-amber-500 transition-colors">Wrong amount</p>
                      <p className="text-xs font-mono font-bold text-white">{formatCurrency(5000)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-[9px] uppercase tracking-widest font-mono text-white/40">Grace Ojo // Yesterday</p>
                      <Badge variant="outline" className="text-[8px]">Open</Badge>
                    </div>
                  </div>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
