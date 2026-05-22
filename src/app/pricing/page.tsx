
"use client"

import { useState } from "react"
import { Scaling, TrendingUp, Info, MapPin, Calculator, Search, History } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig
} from "@/components/ui/chart"
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from "recharts"

const chartData = [
  { region: "Sul", avg: 45000, current: 48000 },
  { region: "Sudeste", avg: 38000, current: 42000 },
  { region: "C.Oeste", avg: 32000, current: 35000 },
  { region: "Norte", avg: 15000, current: 18000 },
  { region: "Nordeste", avg: 12000, current: 14000 },
]

const chartConfig = {
  avg: {
    label: "Média Regional",
    color: "hsl(var(--muted-foreground))",
  },
  current: {
    label: "Valor Amostrado",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export default function PricingPage() {
  const [area, setArea] = useState(500)
  const [pricePerHa, setPricePerHa] = useState(35000)

  const totalPrice = area * pricePerHa

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Inteligência de Preços de Terra</h1>
          <p className="text-muted-foreground">Benchmarks de precificação por amostragem e análise comparativa de mercado.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <History className="w-4 h-4" />
            Histórico
          </Button>
          <Button className="bg-primary gap-2">
            <Calculator className="w-4 h-4" />
            Nova Estimativa
          </Button>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-12">
        <Card className="md:col-span-8">
          <CardHeader>
            <CardTitle className="font-headline">Benchmark Regional (R$ / ha)</CardTitle>
            <CardDescription>Comparativo de valores médios de mercado por região brasileira.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="region" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="avg" fill="var(--color-avg)" radius={4} />
                  <Bar dataKey="current" fill="var(--color-current)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="md:col-span-4 bg-primary text-primary-foreground border-none">
          <CardHeader>
            <CardTitle className="font-headline text-white">Simulador de Avaliação</CardTitle>
            <CardDescription className="text-white/70">Ajuste os parâmetros para obter uma estimativa rápida.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm font-medium">
                <span>Área da Propriedade (ha)</span>
                <span className="text-accent-foreground bg-accent px-2 py-0.5 rounded">{area} ha</span>
              </div>
              <Slider 
                value={[area]} 
                max={5000} 
                step={10} 
                onValueChange={(val) => setArea(val[0])}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm font-medium">
                <span>Valor por Hectare (R$)</span>
                <span className="text-accent-foreground bg-accent px-2 py-0.5 rounded">R$ {pricePerHa.toLocaleString()}</span>
              </div>
              <Slider 
                value={[pricePerHa]} 
                max={100000} 
                step={500} 
                onValueChange={(val) => setPricePerHa(val[0])}
              />
            </div>

            <div className="pt-8 border-t border-white/20">
              <span className="text-xs uppercase tracking-wider text-white/50 block mb-1">Valor Estimado do Ativo</span>
              <div className="text-4xl font-bold font-headline">R$ {totalPrice.toLocaleString()}</div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="secondary" className="w-full text-primary font-bold">Gerar Laudo Técnico</Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            <div className="p-2 rounded-lg bg-accent/10">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold">Tendência de Alta</CardTitle>
              <CardDescription className="text-xs">Mercado Centro-Oeste</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Expectativa de valorização de 15% para o próximo semestre devido à expansão da soja.</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            <div className="p-2 rounded-lg bg-accent/10">
              <MapPin className="w-5 h-5 text-accent" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold">Polo Logístico</CardTitle>
              <CardDescription className="text-xs">Impacto Ferroviário</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Propriedades em um raio de 100km do novo porto seco tiveram valorização média de R$ 8.000/ha.</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            <div className="p-2 rounded-lg bg-accent/10">
              <Info className="w-5 h-5 text-accent" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold">Variáveis de Solo</CardTitle>
              <CardDescription className="text-xs">Fator de Correção</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Teores de argila acima de 35% adicionam prêmio de 20% sobre a média regional amostrada.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
