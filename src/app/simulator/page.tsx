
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
  FileCheck,
  AlertTriangle,
  Loader2
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { getMarketData, formatCurrency, PROPERTY_DATA, getProductionData, formatNumber, getLeaseData } from "@/lib/property-data"
import { downloadFile, generateLaudoText } from "@/lib/export-utils"
import { generateTechnicalReport } from "@/ai/flows/generate-technical-report-flow"
import { useToast } from "@/hooks/use-toast"

export default function SimuladorDeValores() {
  const [market, setMarket] = useState<any>(null)
  const [production, setProduction] = useState<any>(null)
  const [lease, setLease] = useState<any>(null)
  const [customAlqueire, setCustomAlqueire] = useState("")
  const [exporting, setExporting] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    setMarket(getMarketData())
    setProduction(getProductionData())
    setLease(getLeaseData())
  }, [])

  if (!market || !production || !lease) return null

  const currentAlqueirePrice = parseFloat(customAlqueire.replace(/\./g, '').replace(',', '.')) || market.pricePerAlqueire;
  const calculatedTotalPatrimony = currentAlqueirePrice * PROPERTY_DATA.totalAreaAlqueires;

  const handleExportLaudo = async () => {
    setExporting(true)
    toast({
      title: "Gerando Laudo com IA",
      description: "Aguarde enquanto a IA redige a argumentação técnica...",
    })

    try {
      // Chama o fluxo de IA que definimos anteriormente
      const aiReport = await generateTechnicalReport({
        propertyName: PROPERTY_DATA.name,
        samplingData: market.regionalResearch.map((r: any) => ({
          source: r.source,
          valuePerAlqueire: r.value,
          description: r.desc
        })),
        complianceStatus: {
          car: true,
          ccir: true,
          itr: true,
          geo: true
        },
        averagePricePerAlqueire: currentAlqueirePrice
      })

      const reportContent = generateLaudoText({
        propertyName: PROPERTY_DATA.name,
        pricePerAlqueire: formatCurrency(currentAlqueirePrice),
        totalValue: formatCurrency(calculatedTotalPatrimony),
        totalProduction: formatNumber(production.totalProduction),
        executiveSummary: aiReport.executiveSummary,
        argumentation: aiReport.argumentation
      })

      downloadFile(`Laudo_VLS_PonteAlta_${new Date().getFullYear()}.txt`, reportContent)
      
      toast({
        title: "Sucesso!",
        description: "O laudo técnico foi baixado no seu dispositivo.",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro na exportação",
        description: "Não foi possível gerar o laudo via IA no momento.",
      })
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopBar />
      
      <main className="px-6 py-12 max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-accent" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Auditoria de Maio/2026</span>
            </div>
            <h1 className="text-4xl font-black text-primary font-headline tracking-tighter uppercase leading-none">Inteligência de Mercado</h1>
            <p className="text-muted-foreground text-lg">Métricas oficiais para Gleba 1C — Morro Agudo/SP.</p>
          </div>
          
          <div className="bg-primary px-10 py-8 rounded-[40px] text-primary-foreground shadow-2xl flex flex-col items-end border-b-8 border-primary/20">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Patrimônio da Terra (10 Alq)</span>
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
                  Benchmarks Regionais (Maio/2026)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead className="px-8 py-4 font-bold text-[10px] uppercase tracking-widest">Referência de Valor</TableHead>
                      <TableHead className="px-8 py-4 text-right font-bold text-[10px] uppercase tracking-widest">Valor / Alqueire</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {market.regionalResearch.map((res: any, i: number) => (
                      <TableRow key={i} className="border-border/30 group">
                        <TableCell className="px-8 py-6 font-bold text-foreground/80 group-hover:text-foreground transition-colors">
                          {res.source}
                          <span className="block text-[8px] text-muted-foreground font-normal uppercase tracking-wider">{res.desc}</span>
                        </TableCell>
                        <TableCell className="px-8 py-6 text-right font-mono font-bold text-accent">
                          {formatCurrency(res.value)}
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-primary/5">
                      <TableCell className="px-8 py-6 font-black text-primary uppercase text-xs">Valor do Ativo (Simulado)</TableCell>
                      <TableCell className="px-8 py-6 text-right font-mono font-black text-primary text-xl">
                        {formatCurrency(currentAlqueirePrice)}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="border border-border/40 bg-card rounded-[40px] p-8 shadow-lg">
               <div className="flex items-center justify-between mb-6">
                  <div className="space-y-1">
                     <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
                        <FileCheck className="w-4 h-4" />
                        Saúde do Contrato (8 Alq Produtivos)
                     </h3>
                     <p className="text-[10px] text-muted-foreground uppercase font-bold">Base: Receita Familiar de {formatCurrency(lease.annualRevenue)}/ano</p>
                  </div>
                  <Badge className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                    lease.revenuePerAlqueire > 10000 ? 'bg-emerald-500/20 text-emerald-500' : 'bg-primary/20 text-primary'
                  }`}>
                    {lease.classification}
                  </Badge>
               </div>

               <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                     <span className="text-[9px] font-bold text-muted-foreground uppercase">Receita por Alqueire Real</span>
                     <div className="text-2xl font-black text-foreground">{formatCurrency(lease.revenuePerAlqueire)}</div>
                  </div>
                  <div className="space-y-1 border-l border-border/30 pl-8">
                     <span className="text-[9px] font-bold text-muted-foreground uppercase">Benchmark Mercado (Méd)</span>
                     <div className="text-2xl font-black text-accent">{formatCurrency(lease.marketMed)}</div>
                  </div>
               </div>

               <div className="mt-8 p-4 bg-muted/20 rounded-2xl border border-dashed border-border/50 flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                  <p className="text-[10px] text-muted-foreground font-medium leading-relaxed">
                     A receita de <span className="text-foreground font-bold">R$ 10.000,00/alqueire</span> está posicionada na faixa <span className="text-primary font-bold">Alta</span> do mercado regional, refletindo a excelência produtiva da Gleba 1C.
                  </p>
               </div>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none rounded-[40px] p-8 space-y-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl" />
              
              <div className="space-y-2 relative z-10">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Ajuste de Avaliação de Terra</span>
                </div>
                <h3 className="text-2xl font-bold font-headline leading-tight">Valor de Alqueire Real</h3>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Inserir Valor (R$)</label>
                  <div className="relative">
                    <Input 
                      placeholder="450.000,00"
                      value={customAlqueire}
                      onChange={(e) => setCustomAlqueire(e.target.value)}
                      className="bg-white/10 border-white/20 text-white h-16 pl-12 font-black text-2xl rounded-2xl placeholder:text-white/20 focus-visible:ring-accent"
                    />
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40" />
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 space-y-4">
                  <div className="flex justify-between items-center opacity-60">
                     <div className="space-y-0.5">
                        <span className="text-[9px] font-black uppercase tracking-widest block">Área Total Auditada</span>
                        <span className="text-[8px] font-bold uppercase">10 Alq / 24.2 Hectares</span>
                     </div>
                  </div>
                  <div className="flex justify-between items-end text-accent">
                    <span className="text-[10px] font-black uppercase tracking-widest font-bold mb-1">Patrimônio Realizado</span>
                    <div className="text-right">
                       <span className="text-3xl font-black block leading-none">{formatCurrency(calculatedTotalPatrimony)}</span>
                       <span className="text-[8px] font-bold text-white/40 uppercase">Referência Maio/2026</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleExportLaudo}
                disabled={exporting}
                className="w-full h-16 bg-accent hover:bg-accent/90 text-primary-foreground font-black uppercase tracking-[0.2em] text-[11px] rounded-3xl shadow-lg relative z-10 group transition-all"
              >
                {exporting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                {exporting ? "Gerando..." : "Exportar Laudo Técnico"}
                {!exporting && <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />}
              </Button>
            </Card>

            <div className="grid grid-cols-2 gap-4">
               <Card className="bg-accent/5 border-accent/20 rounded-[32px] p-6">
                  <span className="text-[9px] font-black uppercase tracking-widest text-accent block mb-2">Produção Total Safra</span>
                  <div className="text-2xl font-black text-white">{formatNumber(production.totalProduction)} <span className="text-sm font-bold opacity-50">TONS</span></div>
                  <p className="text-[8px] text-muted-foreground uppercase mt-1 font-bold">10 Alqueires (1 Ano)</p>
               </Card>
               <Card className="bg-primary/5 border-primary/20 rounded-[32px] p-6">
                  <span className="text-[9px] font-black uppercase tracking-widest text-primary block mb-2">Ton. Cana</span>
                  <div className="text-2xl font-black text-white">{formatCurrency(market.pricePerTonCana)}</div>
                  <p className="text-[8px] text-muted-foreground uppercase mt-1 font-bold">Base Maio/2026</p>
               </Card>
            </div>

            <Card className="bg-emerald-500/5 border-emerald-500/20 rounded-[32px] p-6 flex items-center gap-4">
               <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-emerald-500" />
               </div>
               <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-emerald-500">Gleba de Alta Performance</h4>
                  <p className="text-[9px] text-muted-foreground uppercase font-bold leading-tight">Média Regional Superada em 22%</p>
               </div>
            </Card>
          </div>
        </div>
      </main>

      <OfficialFooter />
    </div>
  )
}
