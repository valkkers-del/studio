"use client"

import { useState, useMemo } from "react"
import { 
  Calculator, 
  FileCheck, 
  FileText, 
  Plus, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Loader2,
  Trash2,
  Map,
  BookOpen,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Gavel
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { generateTechnicalReport, type TechnicalReportOutput } from "@/ai/flows/generate-technical-report-flow"
import { cn } from "@/lib/utils"

interface Sample {
  id: string
  source: string
  value: number
  note: string
}

export default function AuditDashboard() {
  const { toast } = useToast()
  const [propertyName, setPropertyName] = useState("Fazenda Boa Vista")
  
  // Amostragem inicial com exemplos reais (A, B e C)
  const [samples, setSamples] = useState<Sample[]>([
    { id: "1", source: "Imobiliária Regional A", value: 92500, note: "Padrão de terras férteis na região" },
    { id: "2", source: "Avaliadora Rural B", value: 89000, note: "Estimativa baseada em transações recentes" },
    { id: "3", source: "Consultoria Agrícola C", value: 95500, note: "Ajuste por logística e infraestrutura" },
  ])
  
  const [compliance, setCompliance] = useState({
    car: true,
    ccir: true,
    itr: false,
    geo: true,
  })
  
  const [newSource, setNewSource] = useState("")
  const [newValue, setNewValue] = useState("")
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState<TechnicalReportOutput | null>(null)

  // Cálculo automático da média
  const averagePerAlqueire = useMemo(() => {
    if (samples.length === 0) return 0
    return samples.reduce((acc, curr) => acc + curr.value, 0) / samples.length
  }, [samples])

  const addSample = () => {
    if (!newSource || !newValue) return
    setSamples([...samples, { 
      id: Math.random().toString(), 
      source: newSource, 
      value: parseFloat(newValue),
      note: "Pesquisa de Mercado"
    }])
    setNewSource("")
    setNewValue("")
  }

  const removeSample = (id: string) => {
    setSamples(samples.filter(s => s.id !== id))
  }

  const handleGenerateReport = async () => {
    setLoading(true)
    try {
      const result = await generateTechnicalReport({
        propertyName,
        averagePricePerAlqueire: averagePerAlqueire,
        complianceStatus: compliance,
        samplingData: samples.map(s => ({ 
          source: s.source, 
          valuePerAlqueire: s.value, 
          description: s.note 
        }))
      })
      setReport(result)
      toast({
        title: "Auditoria Inteligente Concluída",
        description: "Argumentação técnica gerada com sucesso.",
      })
    } catch (error) {
      toast({
        title: "Erro na IA",
        description: "Houve um problema ao processar o laudo.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-20 animate-in fade-in duration-700">
      
      {/* Elegante Cabeçalho Corporativo Agro */}
      <div className="bg-primary rounded-3xl p-10 text-primary-foreground shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] relative overflow-hidden border border-white/5">
        <div className="absolute top-0 right-0 p-16 opacity-10 scale-150 rotate-12">
          <Landmark className="w-80 h-80" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge className="bg-accent text-white border-none px-4 py-1 text-[10px] tracking-[0.3em] uppercase font-black shadow-lg">
                Elite Property Audit
              </Badge>
              <div className="h-px w-12 bg-white/20" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter font-headline">
              VLS <span className="text-accent italic">Systems</span>
            </h1>
            <p className="text-primary-foreground/70 max-w-lg text-lg font-medium leading-relaxed">
              Dashboard avançado de auditoria patrimonial, governança e precificação estratégica de ativos rurais.
            </p>
          </div>
          <div className="bg-black/20 backdrop-blur-xl p-8 rounded-2xl border border-white/10 flex flex-col items-end gap-2 shadow-inner">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Média de Mercado Consolidada</span>
            <div className="text-5xl font-black text-accent tabular-nums flex items-baseline gap-2">
              <span className="text-2xl opacity-60 font-medium">R$</span>
              {averagePerAlqueire.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-accent uppercase tracking-widest">
              <TrendingUp className="w-3 h-3" />
              Baseado em {samples.length} Amostras Reais
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-12">
        {/* Coluna Esquerda: Amostragem e Conformidade */}
        <div className="md:col-span-8 space-y-10">
          
          {/* Amostragem de Mercado Profissional */}
          <Card className="border-none shadow-2xl bg-card overflow-hidden rounded-3xl">
            <CardHeader className="bg-muted/40 p-8 border-b">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary rounded-xl shadow-lg">
                  <Calculator className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-black font-headline text-primary tracking-tight">Amostragem de Mercado</CardTitle>
                  <CardDescription className="text-muted-foreground font-medium">Pesquisa ativa para fundamentação de valor venal.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-8">
                {/* Inputs de Amostragem */}
                <div className="flex flex-col sm:flex-row gap-4 p-6 bg-primary/5 rounded-2xl border border-dashed border-primary/20">
                  <Input 
                    placeholder="Fonte (Ex: Imobiliária Rural A)" 
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value)}
                    className="flex-1 bg-white border-none shadow-sm h-14 font-medium px-6 text-lg"
                  />
                  <Input 
                    type="number" 
                    placeholder="Valor (R$)" 
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="w-full sm:w-48 bg-white border-none shadow-sm h-14 font-black px-6 text-lg"
                  />
                  <Button onClick={addSample} className="h-14 px-8 bg-accent hover:bg-accent/90 shrink-0 shadow-xl shadow-accent/20">
                    <Plus className="w-5 h-5" />
                    <span className="ml-2 font-black uppercase text-xs tracking-widest">Adicionar</span>
                  </Button>
                </div>

                {/* Tabela de Amostras */}
                <div className="rounded-2xl border border-border/60 overflow-hidden shadow-sm">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-primary/5 hover:bg-primary/5 border-b-2">
                        <TableHead className="py-5 font-black text-primary text-xs tracking-widest uppercase px-8">Fonte Consultada</TableHead>
                        <TableHead className="py-5 font-black text-primary text-xs tracking-widest uppercase text-right px-8">Valor p/ Alqueire</TableHead>
                        <TableHead className="w-[80px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {samples.map((s) => (
                        <TableRow key={s.id} className="hover:bg-accent/5 transition-all duration-300">
                          <TableCell className="py-6 px-8">
                            <div className="font-bold text-lg text-primary">{s.source}</div>
                            <div className="text-xs text-muted-foreground mt-1 flex items-center gap-2">
                              <ShieldCheck className="w-3 h-3 text-accent" />
                              {s.note}
                            </div>
                          </TableCell>
                          <TableCell className="text-right px-8 font-mono text-xl font-black text-primary">
                            R$ {s.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </TableCell>
                          <TableCell className="text-right px-8">
                            <Button variant="ghost" size="icon" onClick={() => removeSample(s.id)} className="text-destructive hover:bg-destructive/10 rounded-full">
                              <Trash2 className="w-5 h-5" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cartões Visuais de Conformidade */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-xl font-black flex items-center gap-3 text-primary tracking-tight uppercase text-xs">
                <Gavel className="w-5 h-5 text-accent" />
                Checklist de Conformidade Jurídica
              </h3>
              <Badge variant="outline" className="border-accent text-accent font-black">Audit 2.4.1</Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { id: 'car', label: 'CAR', desc: 'Cad. Ambiental' },
                { id: 'ccir', label: 'CCIR', desc: 'Certificado Incra' },
                { id: 'itr', label: 'ITR', desc: 'Imp. Territorial' },
                { id: 'geo', label: 'GEO', desc: 'Georreferenc.' },
              ].map((item) => {
                const isRegular = compliance[item.id as keyof typeof compliance];
                return (
                  <Card key={item.id} className={cn(
                    "border-none shadow-xl transition-all duration-500 hover:-translate-y-2 group overflow-hidden",
                    isRegular ? "bg-emerald-50/50" : "bg-amber-50/50"
                  )}>
                    <CardContent className="p-6 flex flex-col justify-between h-full space-y-6 relative">
                      <div className={cn(
                        "absolute -right-4 -top-4 w-16 h-16 rounded-full opacity-5 scale-150 transition-transform group-hover:scale-[2] duration-700",
                        isRegular ? "bg-emerald-600" : "bg-amber-600"
                      )} />
                      
                      <div className="flex justify-between items-start relative z-10">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">{item.label}</p>
                          <h4 className="font-bold text-primary text-base leading-tight">{item.desc}</h4>
                        </div>
                        <div className={cn(
                          "p-2 rounded-lg",
                          isRegular ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
                        )}>
                          {isRegular ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                        </div>
                      </div>
                      
                      <Badge className={cn(
                        "w-fit border-none px-3 py-1 text-[10px] font-black uppercase tracking-widest shadow-sm",
                        isRegular ? "bg-emerald-600 text-white" : "bg-amber-600 text-white"
                      )}>
                        {isRegular ? "Regularizado" : "Pendente"}
                      </Badge>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>

        {/* Coluna Direita: Ações e Laudo AI */}
        <div className="md:col-span-4 space-y-10">
          <Card className="bg-primary border-none shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden text-primary-foreground sticky top-8 rounded-3xl border border-white/5">
            <CardHeader className="p-8">
              <CardTitle className="flex items-center gap-3 text-3xl font-black font-headline">
                <Sparkles className="w-8 h-8 text-accent animate-pulse" />
                Laudo Final
              </CardTitle>
              <CardDescription className="text-primary-foreground/50 font-medium">Processamento de inteligência jurídica para ativos de alto valor.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-50 ml-1">Ativo Rural Auditado</label>
                <Input 
                  value={propertyName}
                  onChange={(e) => setPropertyName(e.target.value)}
                  className="bg-white/10 border-white/10 text-white placeholder:text-white/20 h-14 px-6 font-bold text-lg rounded-xl focus-visible:ring-accent"
                />
              </div>

              {/* Botão Premium Destacado */}
              <Button 
                onClick={handleGenerateReport}
                disabled={loading}
                className="w-full h-16 bg-accent hover:bg-accent/90 text-white font-black text-sm uppercase tracking-[0.2em] gap-4 shadow-2xl shadow-accent/30 transition-all active:scale-95 rounded-2xl group"
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6 group-hover:scale-125 transition-transform" />}
                {loading ? "Processando..." : "Gerar Laudo com IA"}
              </Button>

              {report && (
                <div className="animate-in slide-in-from-top-6 duration-700 pt-8 border-t border-white/10 space-y-6">
                  <div className="flex items-center gap-3 text-accent">
                    <BookOpen className="w-6 h-6" />
                    <span className="text-[11px] font-black uppercase tracking-widest">Argumentação Técnica VLS</span>
                  </div>
                  <div className="text-sm text-primary-foreground/90 leading-relaxed italic bg-black/30 p-6 rounded-2xl border border-white/5 shadow-inner">
                    "{report.argumentation}"
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Risco Patrimonial</span>
                    <Badge className={cn(
                      "border-none uppercase text-[10px] font-black px-3",
                      report.riskLevel === 'LOW' ? 'bg-emerald-600' : 'bg-destructive'
                    )}>
                      {report.riskLevel === 'LOW' ? 'Risco Baixo' : 'Risco Médio'}
                    </Badge>
                  </div>
                  <Button variant="secondary" className="w-full h-12 text-[10px] font-black uppercase tracking-[0.2em] gap-3 bg-white text-primary rounded-xl hover:bg-white/90">
                    <FileText className="w-4 h-4" />
                    Exportar PDF Premium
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