
"use client"

import { useState } from "react"
import { BrainCircuit, FileSearch, ShieldAlert, Sparkles, Loader2, Info } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { analyzeRuralPropertyTitles, type AnalyzeRuralPropertyTitlesOutput } from "@/ai/flows/analyze-rural-property-titles-flow"
import { useToast } from "@/hooks/use-toast"

export default function GovernancePage() {
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalyzeRuralPropertyTitlesOutput | null>(null)
  const { toast } = useToast()

  const handleAnalyze = async () => {
    if (!content.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, insira o conteúdo do documento para análise.",
        variant: "destructive"
      })
      return
    }

    setLoading(true)
    try {
      const response = await analyzeRuralPropertyTitles({ documentContent: content })
      setResult(response)
    } catch (error) {
      toast({
        title: "Erro na Análise",
        description: "Não foi possível processar o documento via AI.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'HIGH_COMPLIANCE':
        return <Badge className="bg-accent">Alta Conformidade</Badge>
      case 'MODERATE_RISK':
        return <Badge variant="secondary" className="bg-amber-100 text-amber-700">Risco Moderado</Badge>
      case 'HIGH_RISK':
        return <Badge variant="destructive">Alto Risco</Badge>
      default:
        return <Badge variant="outline">Incerto</Badge>
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <header className="text-center space-y-2">
        <div className="mx-auto w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
          <BrainCircuit className="w-6 h-6 text-accent" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Inteligência em Governança Imobiliária</h1>
        <p className="text-muted-foreground">Análise de títulos rurais via GenAI para identificação de lacunas jurídicas e riscos de governança.</p>
      </header>

      <div className="grid gap-6">
        <Card className="border-accent/20">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 font-headline">
              <FileSearch className="w-5 h-5 text-accent" />
              Documento para Análise
            </CardTitle>
            <CardDescription>Cole o texto completo da matrícula, contrato ou certidão rural abaixo.</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea 
              placeholder="Cole aqui o conteúdo do documento..." 
              className="min-h-[250px] resize-none focus-visible:ring-accent"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </CardContent>
          <CardFooter className="flex justify-between items-center bg-muted/30 py-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldAlert className="w-4 h-4" />
              Os dados são processados de forma segura e criptografada.
            </div>
            <Button 
              onClick={handleAnalyze} 
              disabled={loading}
              className="bg-accent hover:bg-accent/90 gap-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? "Processando..." : "Iniciar Auditoria Inteligente"}
            </Button>
          </CardFooter>
        </Card>

        {result && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <Card className="border-l-4 border-l-accent shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-headline">Resultado da Auditoria AI</CardTitle>
                  {getStatusBadge(result.complianceStatus)}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Info className="w-4 h-4 text-primary" />
                    Resumo do Diagnóstico
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {result.summary}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Gaps Jurídicos Identificados</h5>
                    <ul className="space-y-2">
                      {result.legalGaps.map((gap, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 shrink-0" />
                          {gap}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Riscos de Governança</h5>
                    <ul className="space-y-2">
                      {result.governanceRisks.map((risk, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                          {risk}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-accent mb-3 flex items-center gap-2">
                    <Sparkles className="w-3 h-3" />
                    Áreas para Atenção Humana
                  </h5>
                  <div className="grid md:grid-cols-2 gap-4">
                    {result.areasForAttention.map((area, i) => (
                      <div key={i} className="text-xs bg-white p-2 rounded shadow-sm border">
                        {area}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
