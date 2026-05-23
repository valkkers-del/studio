
"use client"

import { useState, useEffect } from "react"
import { TopBar } from "@/components/agro/top-bar"
import { OfficialFooter } from "@/components/agro/official-footer"
import { 
  DollarSign,
  Calculator,
  ShieldCheck,
  Search,
  ArrowRight,
  TrendingUp,
  Landmark
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getMarketData, formatCurrency, PROPERTY_DATA, getProductionData, formatNumber } from "@/lib/property-data"

export default function SimuladorDeValores() {
  const [market, setMarket] = useState<any>(null)
  const [production, setProduction] = useState<any>(null)
  const [customAlqueire, setCustomAlqueire] = useState("")

  useEffect(() => {
    setMarket(getMarketData())
    setProduction(getProductionData())
  }, [])

  if (!market || !production) return null

  const currentAlqueirePrice = parseFloat(customAlqueire) || market.pricePerAlqueire;
  const calculatedTotalPatrimony = currentAlqueirePrice * PROPERTY_DATA.totalAreaAlqueires;

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopBar />
      
      <main className="px-6 py-12 max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-accent" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Auditoria Patrimonial Real</span>
            </div>
            <h1 className="text-4xl font-black text-primary font-headline tracking-tighter uppercase">Inteligência de Mercado</h1>
            <p className="text-muted-foreground text-lg">Métricas oficiais para Gleba 1C em Morro Agudo/SP.</p>
          </div>
          
          <div className="bg-primary px-10 py-8 rounded-[40px] text-primary-foreground shadow-2xl flex flex-col items-end">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Patrimônio Total (10 Alq)</span>
            <div className="text-4xl font-black tabular-nums">
              {formatCurrency(calculatedTotalPatrimony)}
            </div>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <Card className="border-none shadow-xl bg-card rounded-[40px] overflow-hidden">
              <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
                <CardTitle className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Pesquisa de Solo e Valor Venal
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead className="px-8 py-4 font-bold text-[10px] uppercase tracking-widest">Fonte Imobiliária</TableHead>
                      <TableHead className="px-8 py-4 text-right font-bold text-[10px] uppercase tracking-widest">Valor / Alqueire</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {market.regionalResearch.map((res: any, i: number) => (
                      <TableRow key={i} className="border-border/30">
                        <TableCell className="px-8 py-6 font-bold text-foreground/80">{res.source}</TableCell>
                        <TableCell className="px-8 py-6 text-right font-mono font-bold text-accent">
                          {formatCurrency(res.value)}
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-primary/5">
                      <TableCell className="px-8 py-6 font-black text-primary uppercase text-xs">Média Ponderada Morro Agudo</TableCell>
                      <TableCell className="px-8 py-6 text-right font-mono font-black text-primary text-xl">
                        {formatCurrency(market.pricePerAlqueire)}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
               <Card className="bg-accent/5 border-accent/20 rounded-[32px] p-6">
                  <span className="text-[9px] font-black uppercase tracking-widest text-accent block mb-2">Produção Total Safra</span>
                  <div className="text-2xl font-black text-white">{formatNumber(production.totalProduction)} <span className="text-sm font-bold opacity-50">TONS</span></div>
                  <p className="text-[8px] text-muted-foreground uppercase mt-1 font-bold">10 Alqueires (1 Ano)</p>
               </Card>
               <Card className="bg-primary/5 border-primary/20 rounded-[32px] p-6">
                  <span className="text-[9px] font-black uppercase tracking-widest text-primary block mb-2">Valor da Safra Estimado</span>
                  <div className="text-2xl font-black text-white">{formatCurrency(production.totalProduction * market.pricePerTonCana)}</div>
                  <p className="text-[8px] text-muted-foreground uppercase mt-1 font-bold">Base Consecana/ATR Alto</p>
               </Card>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none rounded-[40px] p-8 space-y-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl" />
              
              <div className="space-y-2 relative z-10">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Simulador de Valor Customizado</span>
                </div>
                <h3 className="text-2xl font-bold font-headline leading-tight">Ajuste o Valor do Alqueire</h3>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Inserir Valor / Alqueire (R$)</label>
                  <div className="relative">
                    <Input 
                      placeholder="450.000,00"
                      value={customAlqueire}
                      onChange={(e) => setCustomAlqueire(e.target.value)}
                      className="bg-white/10 border-white/20 text-white h-16 pl-12 font-black text-2xl rounded-2xl placeholder:text-white/20"
                    />
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40" />
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 space-y-4">
                  <div className="flex justify-between items-center opacity-60">
                    <span className="text-[10px] font-black uppercase tracking-widest">Área Total Auditada</span>
                    <span className="text-sm font-bold">10 Alqueires Paulistas</span>
                  </div>
                  <div className="flex justify-between items-center text-accent">
                    <span className="text-[10px] font-black uppercase tracking-widest font-bold">Patrimônio Realizado</span>
                    <span className="text-3xl font-black">{formatCurrency(calculatedTotalPatrimony)}</span>
                  </div>
                </div>
              </div>

              <Button className="w-full h-16 bg-accent hover:bg-accent/90 text-primary-foreground font-black uppercase tracking-[0.2em] text-[11px] rounded-3xl shadow-lg relative z-10 group">
                Gerar Auditoria de Valor
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>

            <Card className="bg-card/50 border-border/40 rounded-[32px] p-6 flex items-center gap-4">
               <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-emerald-500" />
               </div>
               <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-foreground">Gleba 1C Regularizada</h4>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold">Documentação 100% Blindada</p>
               </div>
            </Card>
          </div>
        </div>
      </main>

      <OfficialFooter />
    </div>
  )
}
