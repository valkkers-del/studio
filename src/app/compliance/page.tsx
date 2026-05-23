
"use client"

import { useState } from "react"
import { ShieldCheck, Search, Filter, FileText, AlertCircle, CheckCircle2, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"

const certificatesData = [
  { id: 1, property: "Sítio Ponte Alta (Gleba 1C)", car: "Ativo", ccir: "Ativo", itr: "Ativo", lastAudit: "Maio/2026" },
  { id: 2, property: "Fazenda Sol Poente", car: "Ativo", ccir: "Ativo", itr: "Ativo", lastAudit: "12/09/2023" },
  { id: 3, property: "Recanto da Serra", car: "Ativo", ccir: "Ativo", itr: "Ativo", lastAudit: "05/10/2023" },
  { id: 4, property: "Pampa Verde", car: "Pendente", ccir: "Ativo", itr: "Ativo", lastAudit: "28/08/2023" },
  { id: 5, property: "Vale Dourado", car: "Ativo", ccir: "Vencido", itr: "Ativo", lastAudit: "01/10/2023" },
]

export default function CompliancePage() {
  const [searchTerm, setSearchTerm] = useState("")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Ativo":
        return <Badge className="bg-accent gap-1"><CheckCircle2 className="w-3 h-3" /> Regular</Badge>
      case "Pendente":
        return <Badge variant="secondary" className="gap-1 bg-amber-100 text-amber-700"><Clock className="w-3 h-3" /> Pendente</Badge>
      case "Vencido":
        return <Badge variant="destructive" className="gap-1"><AlertCircle className="w-3 h-3" /> Vencido</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredData = certificatesData.filter(item => 
    item.property.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Monitor de Certidões Obrigatórias</h1>
          <p className="text-muted-foreground">Rastreamento em tempo real de conformidade jurídica para CAR, CCIR e ITR.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filtros
          </Button>
          <Button className="bg-primary gap-2">
            <ShieldCheck className="w-4 h-4" />
            Auditar Tudo
          </Button>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Regularidade CAR</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">19 / 20</div>
            <p className="text-xs text-muted-foreground mt-1">
              95% das propriedades regulares
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Regularidade CCIR</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">19 / 20</div>
            <p className="text-xs text-muted-foreground mt-1">
              95% das propriedades regulares
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Regularidade ITR</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">20 / 20</div>
            <p className="text-xs text-emerald-500 font-medium mt-1">
              100% dos ativos em conformidade
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle className="font-headline">Status Detalhado por Ativo</CardTitle>
              <CardDescription>Consulte a situação documental de cada propriedade do portfólio.</CardDescription>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Pesquisar propriedade..."
                className="pl-8 bg-muted/30"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Propriedade</TableHead>
                <TableHead>CAR</TableHead>
                <TableHead>CCIR</TableHead>
                <TableHead>ITR</TableHead>
                <TableHead>Última Auditoria</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item) => (
                <TableRow key={item.id} className={item.property.includes("Ponte Alta") ? "bg-primary/5" : ""}>
                  <TableCell className="font-medium">{item.property}</TableCell>
                  <TableCell>{getStatusBadge(item.car)}</TableCell>
                  <TableCell>{getStatusBadge(item.ccir)}</TableCell>
                  <TableCell>{getStatusBadge(item.itr)}</TableCell>
                  <TableCell className="text-muted-foreground text-xs">{item.lastAudit}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <FileText className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
