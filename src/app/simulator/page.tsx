
"use client"

import { useState, useMemo } from "react"
import { TopBar } from "@/components/agro/top-bar"
import { OfficialFooter } from "@/components/agro/official-footer"
import { 
  Plus, 
  Trash2,
  TrendingUp,
  Search,
  DollarSign,
  Calculator
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface Sample {
  id: string
  source: string
  value: number
}

export default function SimuladorDeValores() {
  const [samples, setSamples] = useState<Sample[]>([
    { id: "1", source: "Pesquisa Imobiliária A", value: 92500 },
    { id: "2", source: "Pesquisa Imobiliária B", value: 89000 },
    { id: "3", source: "Pesquisa Imobiliária C", value: 95500 },
  ])
  
  const [newSource, setNewSource] = useState("")
  const [newValue, setNewValue] = useState("")
  const [tonValue, setTonValue] = useState("145.50")

  const averagePerAlqueire = useMemo(() => {
    if (samples.length === 0) return 0
    return samples.reduce((acc, curr) => acc + curr.value, 0) / samples.length
  }, [samples])

  const addSample = () => {
    if (!newSource || !newValue) return
    setSamples([...samples, { 
      id: Math.random().toString(), 
      source: newSource, 
      value: parseFloat(newValue)
    }])
    setNewSource("")
    setNewValue("")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopBar />
      
      <main className="px-6 py-12 max-w-5xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-accent" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Análise Reservada</span>
            </div>
            <h1 className="text-4xl font-black text-primary font-headline tracking-tighter">Simulador de Mercado</h1>
            <p className="text-muted-foreground text-lg">Cálculo de média por amostragem imobiliária regional.</p>
          </div>
          
          <div className="bg-primary px-10 py-8 rounded-[40px] text-primary-foreground shadow-2xl flex flex-col items-end">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Média Consolidada</span>
            <div className="text-4xl font-black tabular-nums">
              <span className="text-xl opacity-60 mr-2">R$</span>
              {averagePerAlqueire.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
          </div>
        </header>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Card className="border-none shadow-xl bg-card rounded-[40px] overflow-hidden">
              <CardHeader className="p-8 border-b border-border/50">
                <CardTitle className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Amostragem de Mercado (Oculta)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="flex flex-col sm:flex-row gap-4 p-6 bg-muted/20 rounded-3xl border border-dashed border-border">
                  <Input 
                    placeholder="Fonte / Imobiliária" 
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value)}
                    className="flex-1 bg-background h-12"
                  />
                  <Input 
                    type="number" 
                    placeholder="Valor R$ / Alqueire" 
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="w-full sm:w-48 bg-background h-12"
                  />
                  <Button onClick={addSample} className="h-12 px-8 bg-accent hover:bg-accent/90">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="rounded-2xl border overflow-hidden">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead className="py-4 font-bold text-[10px] uppercase tracking-widest">Fonte</TableHead>
                        <TableHead className="py-4 text-right font-bold text-[10px] uppercase tracking-widest">Valor Unitário</TableHead>
                        <TableHead className="w-16"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {samples.map((s) => (
                        <TableRow key={s.id}>
                          <TableCell className="font-bold py-5">{s.source}</TableCell>
                          <TableCell className="text-right font-mono font-bold">
                            R$ {s.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => setSamples(samples.filter(x => x.id !== s.id))} className="text-destructive">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none rounded-[40px] p-8 space-y-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Commodity Ref.</span>
                </div>
                <h3 className="text-xl font-bold font-headline">Cana-de-Açúcar</h3>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-60">Valor Tonelada (ATR)</label>
                <div className="relative">
                  <Input 
                    type="number" 
                    value={tonValue}
                    onChange={(e) => setTonValue(e.target.value)}
                    className="bg-white/10 border-white/20 text-white h-14 pl-12 font-black text-xl"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold opacity-40">R$</span>
                </div>
              </div>

              <div className="p-6 bg-black/20 rounded-3xl space-y-2">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest opacity-50">
                  <span>Trend Regional</span>
                  <TrendingUp className="w-3 h-3 text-accent" />
                </div>
                <div className="text-3xl font-black text-accent">+ 4.2%</div>
                <p className="text-[10px] opacity-60 uppercase font-bold leading-tight">Projeção centro-sul para safra 24/25.</p>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <OfficialFooter />
    </div>
  )
}
