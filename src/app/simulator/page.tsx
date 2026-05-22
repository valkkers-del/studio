
"use client"

import { useState, useMemo } from "react"
import { 
  Calculator, 
  Plus, 
  Trash2,
  TrendingUp,
  Landmark,
  ShieldCheck,
  Search,
  DollarSign
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

interface Sample {
  id: string
  source: string
  value: number
  note: string
}

export default function SimuladorDeValores() {
  const [samples, setSamples] = useState<Sample[]>([
    { id: "1", source: "Imobiliária Regional A", value: 92500, note: "Padrão de terras férteis" },
    { id: "2", source: "Avaliadora Rural B", value: 89000, note: "Transações recentes" },
    { id: "3", source: "Consultoria Agrícola C", value: 95500, note: "Ajuste logístico" },
  ])
  
  const [newSource, setNewSource] = useState("")
  const [newValue, setNewValue] = useState("")
  const [tonValue, setTonValue] = useState("140.50") // Valor da tonelada de cana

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

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      
      {/* Header do Simulador */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-px w-12 bg-accent" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Análise de Mercado</span>
          </div>
          <h1 className="text-4xl font-black text-primary font-headline tracking-tighter leading-none">
            Simulador de Valores Reais
          </h1>
          <p className="text-muted-foreground text-lg">
            Amostragem ativa e precificação estratégica de ativos rurais.
          </p>
        </div>
        
        <div className="bg-primary p-8 rounded-3xl text-white shadow-2xl flex flex-col items-end gap-1">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Média Consolidada</span>
          <div className="text-4xl font-black text-accent tabular-nums">
            <span className="text-xl opacity-60 mr-2">R$</span>
            {averagePerAlqueire.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-12">
        
        {/* Tabela de Amostragem (Camada Oculta da Home) */}
        <div className="md:col-span-8">
          <Card className="border-none shadow-xl bg-white rounded-3xl overflow-hidden">
            <CardHeader className="bg-slate-50 p-8 border-b">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary rounded-xl shadow-lg">
                  <Search className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl font-black text-primary font-headline uppercase tracking-tight">Pesquisa Imobiliária Ativa</CardTitle>
                  <CardDescription className="text-xs font-medium">Dados brutos para fundamentação de valor venal.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-8">
                {/* Inputs de Amostragem */}
                <div className="flex flex-col sm:flex-row gap-4 p-4 bg-primary/5 rounded-2xl border border-dashed border-primary/20">
                  <Input 
                    placeholder="Fonte Consultada" 
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value)}
                    className="flex-1 bg-white border-none shadow-sm h-12 font-medium"
                  />
                  <Input 
                    type="number" 
                    placeholder="Valor R$ / Alqueire" 
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="w-full sm:w-48 bg-white border-none shadow-sm h-12 font-black"
                  />
                  <Button onClick={addSample} className="h-12 px-6 bg-accent hover:bg-accent/90 shadow-lg">
                    <Plus className="w-4 h-4 mr-2" />
                    <span className="font-black uppercase text-[10px] tracking-widest">Adicionar</span>
                  </Button>
                </div>

                <div className="rounded-2xl border border-border/40 overflow-hidden shadow-sm">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50">
                        <TableHead className="py-4 font-black text-xs tracking-widest uppercase text-primary">Fonte</TableHead>
                        <TableHead className="py-4 font-black text-xs tracking-widest uppercase text-primary text-right">Valor Unitário</TableHead>
                        <TableHead className="w-[60px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {samples.map((s) => (
                        <TableRow key={s.id} className="hover:bg-accent/5">
                          <TableCell className="py-5 font-bold text-primary">{s.source}</TableCell>
                          <TableCell className="text-right font-mono font-black text-primary">
                            R$ {s.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => removeSample(s.id)} className="text-destructive">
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
        </div>

        {/* Parâmetros Especiais: Cana-de-açúcar */}
        <div className="md:col-span-4 space-y-8">
          <Card className="border-none shadow-xl bg-primary text-white rounded-3xl overflow-hidden">
            <CardHeader className="p-8">
              <CardTitle className="text-sm font-black uppercase tracking-[0.2em] text-accent flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Commodity Reference
              </CardTitle>
              <CardDescription className="text-white/40 font-medium">Parâmetros de produção e liquidez.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-50">Valor Tonelada Cana (ATR)</label>
                <div className="relative">
                  <Input 
                    type="number" 
                    value={tonValue}
                    onChange={(e) => setTonValue(e.target.value)}
                    className="bg-white/10 border-white/10 text-white h-14 pl-12 font-black text-xl rounded-xl focus:ring-accent"
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 font-bold">R$</div>
                </div>
              </div>

              <div className="p-6 bg-black/20 rounded-2xl border border-white/5 space-y-4">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest opacity-50">
                  <span>Projeção de Valorização</span>
                  <TrendingUp className="w-3 h-3 text-accent" />
                </div>
                <div className="text-3xl font-black text-accent">+ 8.4%</div>
                <p className="text-[10px] text-white/50 leading-relaxed uppercase font-bold">Baseado na tendência do mercado Centro-Sul de açúcar e etanol.</p>
              </div>

              <Button className="w-full h-14 bg-white text-primary hover:bg-white/90 font-black text-[10px] uppercase tracking-widest rounded-xl">
                Atualizar Benchmarks
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
