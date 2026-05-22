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
  TrendingUp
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
  const [samples, setSamples] = useState<Sample[]>([
    { id: "1", source: "Imobiliária Terra Forte", value: 92000, note: "Topografia plana, solo corrigido" },
    { id: "2", source: "Avaliadora Rural Sul", value: 88500, note: "Valor médio de mercado regional" },
    { id: "3", source: "Base de Dados VLS", value: 95000, note: "Prêmio por logística e acesso" },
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
      note: "Pesquisa manual"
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
        title: "Laudo Inteligente Concluído",
        description: "A argumentação técnica foi gerada com base nos dados de mercado.",
      })
    } catch (error) {
      toast({
        title: "Erro na geração",
        description: "Houve um problema ao conectar com a IA.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12 animate-in fade-in duration-700">
      {/* Premium Header */}
      <div className="bg-primary rounded-2xl p-8 text-primary-foreground shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 scale-150">
          <Map className="w-64 h-64" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-3">
            <Badge className="bg-accent text-white border-none px-3 py-1 text-[10px] tracking-widest uppercase font-bold">
              High Performance Audit
            </Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight font-headline">
              VLS <span className="text-accent">Systems</span>
            </h1>
            <p className="text-primary-foreground/70 max-w-xl text-lg font-medium leading-relaxed">
              Plataforma inteligente de auditoria patrimonial e governança de ativos rurais.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-xs font-bold uppercase tracking-widest opacity-50">Média Consolidada</span>
            <div className="text-5xl font-black text-accent tabular-nums">
              R$ {averagePerAlqueire.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              <span className="text-sm font-medium ml-2 opacity-60">/ alq</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-12">
        {/* Left Column: Data & Compliance */}
        <div className="md:col-span-8 space-y-8">
          
          {/* Market Sampling Section */}
          <Card className="border-none shadow-xl bg-card overflow-hidden">
            <CardHeader className="bg-muted/50 border-b">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary rounded-lg">
                  <Calculator className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl font-headline">Amostragem de Mercado</CardTitle>
                  <CardDescription>Pesquisa imobiliária para base de cálculo de valor venal.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4 p-4 bg-muted/30 rounded-xl border border-dashed">
                  <Input 
                    placeholder="Fonte (Ex: Imobiliária Rural)" 
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value)}
                    className="flex-1 bg-white border-none shadow-sm h-12"
                  />
                  <Input 
                    type="number" 
                    placeholder="Valor (R$)" 
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="w-full sm:w-48 bg-white border-none shadow-sm h-12"
                  />
                  <Button onClick={addSample} className="h-12 px-6 bg-accent hover:bg-accent/90 shrink-0">
                    <Plus className="w-5 h-5" />
                    <span className="ml-2 font-bold uppercase text-xs tracking-wider">Adicionar</span>
                  </Button>
                </div>

                <div className="rounded-xl border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-primary/5 hover:bg-primary/5">
                        <TableHead className="font-bold text-primary">FONTE DO DADO</TableHead>
                        <TableHead className="font-bold text-primary text-right">VALOR/ALQUEIRE</TableHead>
                        <TableHead className="w-[80px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {samples.map((s) => (
                        <TableRow key={s.id} className="hover:bg-accent/5 transition-colors">
                          <TableCell className="py-5">
                            <div className="font-bold text-base text-primary">{s.source}</div>
                            <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                              <TrendingUp className="w-3 h-3 text-accent" />
                              {s.note}
                            </div>
                          </TableCell>
                          <TableCell className="text-right font-mono text-base font-bold text-primary">
                            R$ {s.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={() => removeSample(s.id)} className="text-destructive hover:bg-destructive/10">
                              <Trash2 className="w-4 h-4" />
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

          {/* Compliance Status Cards */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 px-1">
              <ShieldCheck className="w-5 h-5 text-accent" />
              Status de Conformidade Jurídica
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { id: 'car', label: 'CAR', desc: 'Cadastro Ambiental' },
                { id: 'ccir', label: 'CCIR', desc: 'Certificado Incra' },
                { id: 'itr', label: 'ITR', desc: 'Imposto Territorial' },
                { id: 'geo', label: 'GEO', desc: 'Georreferenciamento' },
              ].map((item) => {
                const isRegular = compliance[item.id as keyof typeof compliance];
                return (
                  <Card key={item.id} className={cn(
                    "border-none shadow-md transition-all hover:scale-[1.02]",
                    isRegular ? "bg-emerald-50" : "bg-amber-50"
                  )}>
                    <CardContent className="p-5 flex flex-col justify-between h-full space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-1">{item.label}</p>
                          <h4 className="font-black text-primary">{item.desc}</h4>
                        </div>
                        {isRegular ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                        ) : (
                          <AlertCircle className="w-6 h-6 text-amber-600" />
                        )}
                      </div>
                      <Badge className={cn(
                        "w-fit border-none px-2 py-0.5 text-[10px] font-bold uppercase",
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

        {/* Right Column: AI Action & Report */}
        <div className="md:col-span-4 space-y-8">
          <Card className="bg-primary border-none shadow-2xl overflow-hidden text-primary-foreground sticky top-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl font-headline">
                <Landmark className="w-6 h-6 text-accent" />
                Laudo Final
              </CardTitle>
              <CardDescription className="text-primary-foreground/60">Geração de argumentação técnica profissional via IA.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-50">Propriedade Rural</label>
                <Input 
                  value={propertyName}
                  onChange={(e) => setPropertyName(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/30 h-12 focus-visible:ring-accent"
                />
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase opacity-60">Score de Segurança</span>
                  <span className="text-sm font-bold text-accent">88/100</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-[88%] shadow-[0_0_15px_rgba(34,197,94,0.4)]" />
                </div>
              </div>

              <Button 
                onClick={handleGenerateReport}
                disabled={loading}
                className="w-full h-14 bg-accent hover:bg-accent/90 text-white font-black text-sm uppercase tracking-widest gap-3 shadow-xl"
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
                {loading ? "Processando..." : "Gerar Laudo com IA"}
              </Button>

              {report && (
                <div className="animate-in slide-in-from-top-4 duration-500 pt-4 border-t border-white/10 space-y-4">
                  <div className="flex items-center gap-2 text-accent">
                    <BookOpen className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-tighter">Argumentação Gerada</span>
                  </div>
                  <div className="text-sm text-primary-foreground/80 leading-relaxed italic bg-black/20 p-4 rounded-xl border border-white/5">
                    "{report.argumentation}"
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                    <span className="text-[10px] font-bold uppercase opacity-60">Risco Patrimonial</span>
                    <Badge className={cn(
                      "border-none uppercase text-[10px]",
                      report.riskLevel === 'LOW' ? 'bg-emerald-600' : 'bg-destructive'
                    )}>
                      {report.riskLevel === 'LOW' ? 'Baixo Risco' : 'Atenção'}
                    </Badge>
                  </div>
                  <Button variant="secondary" className="w-full text-xs font-bold uppercase gap-2 bg-white text-primary">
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