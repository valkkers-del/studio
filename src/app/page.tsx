"use client"

import { useState, useMemo } from "react"
import { 
  Calculator, 
  FileCheck, 
  ShieldCheck, 
  FileText, 
  Plus, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Loader2,
  Trash2,
  ChevronRight,
  Map,
  BookOpen
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { generateTechnicalReport, type TechnicalReportOutput } from "@/ai/flows/generate-technical-report-flow"

interface Sample {
  id: string
  source: string
  value: number
  note: string
}

export default function AuditDashboard() {
  const { toast } = useToast()
  const [propertyName, setPropertyName] = useState("Fazenda Imperial")
  const [samples, setSamples] = useState<Sample[]>([
    { id: "1", source: "Imobiliária Rural Sul", value: 85000, note: "Terras de cultura" },
    { id: "2", source: "Leilão Regional", value: 72000, note: "Pecuária extensiva" },
    { id: "3", source: "Pesquisa Direta VLS", value: 78000, note: "Média ponderada local" },
  ])
  const [compliance, setCompliance] = useState({
    car: true,
    ccir: true,
    itr: false,
    geo: false,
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
      note: "Amostra manual"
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
        title: "Laudo Gerado com Sucesso",
        description: "A inteligência artificial concluiu a análise de argumentação.",
      })
    } catch (error) {
      toast({
        title: "Erro ao gerar laudo",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12 animate-in fade-in duration-700">
      {/* Header Mobile Optimized */}
      <header className="flex flex-col gap-2 px-1">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-accent border-accent/30 bg-accent/5">VLS SYSTEMS</Badge>
          <div className="h-px flex-1 bg-gradient-to-r from-accent/30 to-transparent" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-primary font-headline">Auditoria Patrimonial</h1>
        <p className="text-sm text-muted-foreground max-w-md">Controle de conformidade e avaliação de mercado com inteligência de argumentação.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Market Sampling Section */}
        <div className="md:col-span-8 space-y-6">
          <Card className="border-accent/10 shadow-sm overflow-hidden">
            <CardHeader className="bg-muted/30 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-accent" />
                    Amostragem de Mercado
                  </CardTitle>
                  <CardDescription>Cálculo de média real por alqueire (Pesquisa Imobiliária)</CardDescription>
                </div>
                <div className="text-right">
                  <span className="text-xs uppercase text-muted-foreground font-bold">Média Regional</span>
                  <div className="text-xl font-bold text-accent">R$ {averagePerAlqueire.toLocaleString()}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input 
                    placeholder="Fonte/Imobiliária" 
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value)}
                    className="flex-1"
                  />
                  <Input 
                    type="number" 
                    placeholder="Valor/Alqueire (R$)" 
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="w-full sm:w-40"
                  />
                  <Button onClick={addSample} size="icon" className="shrink-0 bg-accent">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="text-xs font-bold uppercase">Fonte do Dado</TableHead>
                        <TableHead className="text-xs font-bold uppercase text-right">Valor/Alqueire</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {samples.map((s) => (
                        <TableRow key={s.id}>
                          <TableCell className="font-medium text-sm">
                            {s.source}
                            <div className="text-[10px] text-muted-foreground">{s.note}</div>
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm">
                            R$ {s.value.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => removeSample(s.id)} className="h-8 w-8 text-destructive">
                              <Trash2 className="w-3 h-3" />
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

          {/* Compliance Checklist */}
          <Card className="border-accent/10 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-accent" />
                Certidões Obrigatórias
              </CardTitle>
              <CardDescription>Checklist de regularidade para segurança jurídica do ativo.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'car', label: 'CAR (Cadastro Ambiental Rural)' },
                  { id: 'ccir', label: 'CCIR (Certificado de Imóvel Rural)' },
                  { id: 'itr', label: 'ITR (Imposto Territorial Rural)' },
                  { id: 'geo', label: 'Georreferenciamento (INCRA)' },
                ].map((item) => (
                  <div key={item.id} className="flex items-center space-x-3 p-3 rounded-lg border bg-muted/20 hover:bg-muted/40 transition-colors">
                    <Checkbox 
                      id={item.id} 
                      checked={compliance[item.id as keyof typeof compliance]}
                      onCheckedChange={(checked) => setCompliance(prev => ({ ...prev, [item.id]: !!checked }))}
                    />
                    <label htmlFor={item.id} className="text-sm font-medium leading-none cursor-pointer flex-1">
                      {item.label}
                    </label>
                    {compliance[item.id as keyof typeof compliance] ? (
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-destructive" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action & Result Side Section */}
        <div className="md:col-span-4 space-y-6">
          <Card className="bg-primary text-primary-foreground border-none overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Map className="w-24 h-24" />
            </div>
            <CardHeader className="relative z-10">
              <CardTitle className="text-xl font-headline text-white">Auditoria Final</CardTitle>
              <CardDescription className="text-white/60">Gere o laudo técnico com argumentação explicativa baseada em IA.</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 space-y-6">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase opacity-60">Nome da Propriedade</label>
                <Input 
                  value={propertyName}
                  onChange={(e) => setPropertyName(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-accent"
                />
              </div>
              
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="flex items-center justify-between text-xs mb-2 opacity-70">
                  <span>PONTUAÇÃO TÉCNICA</span>
                  <span>75/100</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-3/4" />
                </div>
              </div>

              <Button 
                onClick={handleGenerateReport}
                disabled={loading}
                className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-12 gap-2 shadow-lg"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                {loading ? "Processando..." : "Gerar Laudo Técnico"}
              </Button>
            </CardContent>
          </Card>

          {/* AI Output (only if exists) */}
          {report && (
            <Card className="border-accent/20 bg-accent/5 animate-in slide-in-from-right-4 duration-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-accent" />
                  Modo Argumentação
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-xs leading-relaxed text-muted-foreground italic border-l-2 border-accent/30 pl-3">
                    {report.argumentation}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-[10px] font-bold uppercase text-muted-foreground">Risco Patrimonial</span>
                    <Badge className={report.riskLevel === 'LOW' ? 'bg-accent' : 'bg-destructive'}>
                      {report.riskLevel === 'LOW' ? 'Baixo Risco' : 'Atenção'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant="outline" size="sm" className="w-full text-xs gap-1">
                  <FileText className="w-3 h-3" />
                  Exportar PDF Profissional
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
