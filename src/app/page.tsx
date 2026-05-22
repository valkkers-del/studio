
"use client"

import { useState } from "react"
import { 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Loader2,
  Map,
  ShieldCheck,
  Gavel,
  ChevronRight,
  Waves
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { generateTechnicalReport, type TechnicalReportOutput } from "@/ai/flows/generate-technical-report-flow"
import { cn } from "@/lib/utils"

export default function DashboardExecutivo() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState<TechnicalReportOutput | null>(null)

  const handleGenerateReport = async () => {
    setLoading(true)
    try {
      // Usando dados mockados para o fluxo simplificado da home
      const result = await generateTechnicalReport({
        propertyName: "Propriedade Toicinho Queimado",
        averagePricePerAlqueire: 92333,
        complianceStatus: { car: true, ccir: true, itr: true, geo: true },
        samplingData: []
      })
      setReport(result)
      toast({
        title: "Inteligência Ativada",
        description: "Argumentação jurídica processada com sucesso.",
      })
    } catch (error) {
      toast({
        title: "Erro na IA",
        description: "Não foi possível gerar a argumentação.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      
      {/* Cabeçalho Executivo */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-px w-12 bg-accent" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Dashboard Executivo</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-primary font-headline leading-none">
              Status da Auditoria Patrimonial
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Visão consolidada de governança e integridade jurídica do ativo rural.
            </p>
          </div>
          <Badge className="bg-primary text-white h-fit py-2 px-6 rounded-full font-bold uppercase tracking-widest text-[10px] shadow-xl">
            Ativo Auditado: 100%
          </Badge>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        
        {/* Lado Esquerdo: Mapa Esquemático e Conformidade */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Representação Visual das Glebas */}
          <Card className="border-none shadow-2xl bg-slate-50 overflow-hidden rounded-[2rem]">
            <CardHeader className="p-8 pb-0">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                <Map className="w-4 h-4 text-accent" />
                Representação Gráfica das Glebas
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="aspect-[21/9] bg-white rounded-3xl border-2 border-dashed border-slate-200 relative overflow-hidden flex items-center justify-center">
                
                {/* Rio Toicinho Queimado */}
                <div className="absolute inset-x-0 h-12 bg-blue-50/50 flex items-center justify-center gap-4">
                  <div className="flex gap-2">
                    {[1,2,3,4,5,6].map(i => (
                      <Waves key={i} className="w-4 h-4 text-blue-200" />
                    ))}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-300">Rio Toicinho Queimado</span>
                  <div className="flex gap-2">
                    {[1,2,3,4,5,6].map(i => (
                      <Waves key={i} className="w-4 h-4 text-blue-200" />
                    ))}
                  </div>
                </div>

                {/* Glebas à Direita */}
                <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                  <div className="w-40 h-24 bg-emerald-100/50 border-2 border-emerald-200 rounded-xl flex items-center justify-center group hover:bg-emerald-200 transition-colors cursor-pointer shadow-sm">
                    <span className="text-xs font-black text-emerald-700 tracking-tighter">GLEBA B</span>
                  </div>
                  <div className="w-40 h-24 bg-emerald-100/50 border-2 border-emerald-200 rounded-xl flex items-center justify-center group hover:bg-emerald-200 transition-colors cursor-pointer shadow-sm">
                    <span className="text-xs font-black text-emerald-700 tracking-tighter">GLEBA C</span>
                  </div>
                </div>

                {/* Área de Proteção */}
                <div className="absolute left-12 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-emerald-500/5 border-4 border-emerald-500/10 flex items-center justify-center">
                  <span className="text-[8px] font-black text-emerald-600/40 text-center uppercase tracking-widest">Reserva<br/>Legal</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Checklist Gerencial (Sigilo 100%) */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-accent" />
              Checklist de Governança
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'CAR', status: 'Regularizado', isOk: true },
                { label: 'CCIR', status: 'Regularizado', isOk: true },
                { label: 'ITR', status: 'Em Análise', isOk: false },
                { label: 'GEO', status: 'Regularizado', isOk: true },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col gap-2 transition-transform hover:-translate-y-1">
                  <span className="text-xs font-black text-primary/40 tracking-widest">{item.label}</span>
                  <div className="flex items-center gap-2">
                    {item.isOk ? <CheckCircle2 className="w-4 h-4 text-accent" /> : <AlertCircle className="w-4 h-4 text-amber-500" />}
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-wider",
                      item.isOk ? "text-accent" : "text-amber-600"
                    )}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lado Direito: IA e Argumentação */}
        <div className="lg:col-span-5">
          <Card className="bg-primary border-none shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] overflow-hidden rounded-[2.5rem] text-primary-foreground sticky top-24">
            <CardHeader className="p-10 pb-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-accent rounded-2xl shadow-2xl">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div className="h-px flex-1 bg-white/10" />
              </div>
              <CardTitle className="text-3xl font-black font-headline tracking-tighter">
                Argumentação Jurídica
              </CardTitle>
              <CardDescription className="text-white/50 font-medium">
                Inteligência sintética para defesa de ativos rurais.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-8">
              
              <div className="space-y-2">
                <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Instrução do Sistema</p>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-[11px] text-white/70 leading-relaxed italic">
                  "O sistema está configurado para gerar teses de valorização baseadas na conformidade ambiental e logística das Glebas B e C."
                </div>
              </div>

              <Button 
                onClick={handleGenerateReport}
                disabled={loading}
                className="w-full h-16 bg-accent hover:bg-accent/90 text-white font-black text-xs uppercase tracking-[0.2em] gap-4 shadow-2xl shadow-accent/20 transition-all active:scale-95 rounded-2xl"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Gavel className="w-5 h-5" />}
                {loading ? "Processando..." : "Acionar IA Jurídica"}
              </Button>

              {report && (
                <div className="animate-in slide-in-from-top-4 duration-500 pt-8 border-t border-white/10 space-y-6">
                  <div className="text-sm text-primary-foreground/90 leading-relaxed p-6 bg-black/20 rounded-2xl border border-white/5 italic">
                    {report.argumentation}
                  </div>
                  <Button variant="outline" className="w-full h-12 border-white/10 text-white bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest gap-2 hover:bg-white/10">
                    Copiar Argumentação Técnica
                    <ChevronRight className="w-3 h-3" />
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
