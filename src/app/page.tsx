
import { 
  TrendingUp, 
  Map, 
  ShieldCheck, 
  Clock, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function Dashboard() {
  const properties = [
    { id: "001", name: "Fazenda Sol Poente", state: "MT", value: "R$ 12.5M", change: "+4.2%", trend: "up" },
    { id: "002", name: "Recanto da Serra", state: "GO", value: "R$ 8.2M", change: "-1.5%", trend: "down" },
    { id: "003", name: "Pampa Verde", state: "RS", value: "R$ 15.7M", change: "+2.8%", trend: "up" },
    { id: "004", name: "Vale Dourado", state: "MS", value: "R$ 10.1M", change: "+0.5%", trend: "up" },
  ]

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Painel Analítico de Auditoria</h1>
          <p className="text-muted-foreground">Visão geral do portfólio de propriedades rurais e governança.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Clock className="w-4 h-4" />
            Exportar Relatório
          </Button>
          <Button size="sm" className="gap-2 bg-primary">
            <Map className="w-4 h-4" />
            Nova Propriedade
          </Button>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Área Total Gerenciada</CardTitle>
            <Map className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42.500 ha</div>
            <p className="text-xs text-muted-foreground">
              +12% em relação ao mês anterior
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conformidade Média</CardTitle>
            <ShieldCheck className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <p className="text-xs text-muted-foreground">
              4 certificações com pendências
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">VAB Portfólio</CardTitle>
            <TrendingUp className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ 142.8M</div>
            <p className="text-xs text-muted-foreground">
              Estimativa baseada em amostragem
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-destructive/20 bg-destructive/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alertas Críticos</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">03</div>
            <p className="text-xs text-muted-foreground">
              Certidões ITR vencendo em 7 dias
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-headline">Propriedades sob Auditoria</CardTitle>
            <CardDescription>Principais ativos em monitoramento jurídico e mercadológico.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Propriedade</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Avaliação</TableHead>
                  <TableHead>Tendência</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {properties.map((prop) => (
                  <TableRow key={prop.id}>
                    <TableCell className="font-medium">{prop.name}</TableCell>
                    <TableCell>{prop.state}</TableCell>
                    <TableCell>{prop.value}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {prop.trend === 'up' ? (
                          <ArrowUpRight className="w-4 h-4 text-accent" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 text-destructive" />
                        )}
                        <span className={prop.trend === 'up' ? 'text-accent' : 'text-destructive'}>
                          {prop.change}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Ver Detalhes</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-headline">Resumo de Governança</CardTitle>
            <CardDescription>Status das obrigações acessórias obrigatórias.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>CAR (Cadastro Ambiental Rural)</span>
                <Badge variant="default" className="bg-accent">98% Em Dia</Badge>
              </div>
              <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                <div className="bg-accent h-full w-[98%] transition-all" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>CCIR (Certificado de Imóvel Rural)</span>
                <Badge variant="default" className="bg-accent">92% Em Dia</Badge>
              </div>
              <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                <div className="bg-accent h-full w-[92%] transition-all" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>ITR (Imposto Territorial Rural)</span>
                <Badge variant="destructive">85% Alerta</Badge>
              </div>
              <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                <div className="bg-destructive/60 h-full w-[85%] transition-all" />
              </div>
            </div>
            
            <div className="pt-4 border-t mt-4">
              <h4 className="text-sm font-semibold mb-2">Próximos Vencimentos</h4>
              <div className="space-y-2">
                <div className="text-xs flex justify-between items-center p-2 rounded bg-muted/50">
                  <span>ITR - Fazenda Sol Poente</span>
                  <span className="font-mono text-destructive">14/10/2023</span>
                </div>
                <div className="text-xs flex justify-between items-center p-2 rounded bg-muted/50">
                  <span>CCIR - Recanto da Serra</span>
                  <span className="font-mono text-amber-600">22/11/2023</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
