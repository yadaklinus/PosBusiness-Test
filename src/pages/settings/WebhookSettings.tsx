import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Badge } from '@/src/components/ui/badge';
import { Copy, RefreshCw, Zap, CheckCircle2, XCircle } from 'lucide-react';

export default function WebhookSettings() {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedSecret, setCopiedSecret] = useState(false);

  const copyToClipboard = (text: string, isUrl: boolean) => {
    navigator.clipboard.writeText(text);
    if (isUrl) {
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } else {
      setCopiedSecret(true);
      setTimeout(() => setCopiedSecret(false), 2000);
    }
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-white/10 pb-6 sm:pb-8">
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-[0.3em] text-indigo-400 font-bold mb-2">Integrations</p>
          <h1 className="text-xl sm:text-2xl font-light tracking-tight text-white uppercase">MONIEPOINT_WEBHOOK</h1>
          <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] font-mono text-white/40 mt-1">Live Event Configuration</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        <div className="md:col-span-1 space-y-6 sm:space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Connection Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">Status</span>
                <Badge variant="success" className="gap-2"><div className="w-1.5 h-1.5 rounded-none bg-green-500 animate-pulse" /> Active</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">Last Event</span>
                <span className="text-[10px] font-mono font-bold tracking-widest text-white">2 mins ago</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">Total Received</span>
                <span className="text-[10px] font-mono font-bold tracking-widest text-white opacity-80">142,305</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">Delivery Failure</span>
                <span className="text-[10px] font-mono font-bold tracking-widest text-red-500">0.02%</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6 sm:space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Endpoint Details</CardTitle>
              <CardDescription>Configure these exact values in your Moniepoint Business Portal.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/60">Webhook URL</label>
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-[9px]" onClick={() => copyToClipboard('https://api.posledger.ng/v1/webhook/mnp-1a2b3c4d', true)}>
                    {copiedUrl ? <CheckCircle2 className="w-3 h-3 text-green-500 mr-2" /> : <Copy className="w-3 h-3 mr-2 text-white/60" />}
                    {copiedUrl ? 'Copied' : 'Copy URL'}
                  </Button>
                </div>
                <div className="font-mono text-xs text-white bg-white/5 border border-white/10 p-3 overflow-x-auto whitespace-nowrap">
                  https://api.posledger.ng/v1/webhook/mnp-1a2b3c4d
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/60">Signing Secret</label>
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-[9px]" onClick={() => copyToClipboard('sec_9f8g7h6j5k4l3m2n1b', false)}>
                    {copiedSecret ? <CheckCircle2 className="w-3 h-3 text-green-500 mr-2" /> : <Copy className="w-3 h-3 mr-2 text-white/60" />}
                    {copiedSecret ? 'Copied' : 'Copy Secret'}
                  </Button>
                </div>
                <div className="font-mono text-xs text-amber-500 bg-amber-500/5 border border-amber-500/20 p-3 tracking-widest break-all">
                  sec_9f8g7h6j5k4l3m2n1b...
                </div>
              </div>
              
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Button variant="outline" className="text-red-400 hover:bg-red-500/10 hover:text-red-400 border-red-500/20">
                  <RefreshCw className="w-3 h-3 mr-2" /> Rotate Secrets
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold border-l-2 border-indigo-500 pl-3 mb-4">Recent Payload Activity</h2>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#050505] text-white/50 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Event Type</th>
                    <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Status</th>
                    <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Time</th>
                    <th className="px-6 py-4 text-[9px] uppercase tracking-[0.3em] font-bold">Latency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 bg-transparent">
                  {[1,2,3,4,5].map((_, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Zap className="w-3 h-3 text-indigo-400" />
                          <span className="font-mono text-[10px] tracking-widest text-white">TRANSACTION_SUCCESS</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3 text-green-500" /> <span className="text-[9px] font-mono text-green-500/80 tracking-widest">200 OK</span></span>
                      </td>
                      <td className="px-6 py-4 text-white/50 font-mono text-[9px] uppercase tracking-widest">
                        {Math.floor(Math.random() * 59)} secs ago
                      </td>
                      <td className="px-6 py-4 text-white/50 font-mono text-[9px] uppercase tracking-widest">
                        {Math.floor(Math.random() * 15 + 5)}ms
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
