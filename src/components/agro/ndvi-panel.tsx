
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Seg', val: 0.65 },
  { name: 'Ter', val: 0.68 },
  { name: 'Qua', val: 0.72 },
  { name: 'Qui', val: 0.70 },
  { name: 'Sex', val: 0.75 },
  { name: 'Sáb', val: 0.82 },
  { name: 'Dom', val: 0.84 },
];

export function NDVIPanel() {
  return (
    <Card className="border-border/40 bg-card/50">
      <CardHeader className="flex flex-row items-center justify-between py-4">
        <div>
          <CardTitle className="text-sm font-serif font-bold text-primary">Análise NDVI</CardTitle>
          <p className="text-[10px] text-muted-foreground">Índice de Vegetação Médio</p>
        </div>
        <Badge className="bg-emerald/10 text-accent border-emerald/20">Saudável</Badge>
      </CardHeader>
      <CardContent className="h-[180px] p-0 pb-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(65% 0.18 145)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="oklch(65% 0.18 145)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip 
              contentStyle={{ backgroundColor: 'oklch(16% 0.03 145)', border: '1px solid oklch(25% 0.03 145)', borderRadius: '8px' }}
              itemStyle={{ color: 'oklch(95% 0.01 85)' }}
            />
            <Area type="monotone" dataKey="val" stroke="oklch(65% 0.18 145)" fillOpacity={1} fill="url(#colorVal)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
