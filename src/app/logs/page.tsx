
import { History, Search, ShieldCheck, User, Clock, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const logs = [
  { id: 1, user: "admin@vlssystems.com", action: "Visualização de Matrícula", asset: "Fazenda Sol Poente", time: "Hoje, 14:22", status: "success" },
  { id: 2, user: "auditor_externo@mail.com", action: "Upload de Certidão CAR", asset: "Pampa Verde", time: "Hoje, 11:05", status: "success" },
  { id: 3, user: "admin@vlssystems.com", action: "Tentativa de Exclusão", asset: "Recanto da Serra", time: "Ontem, 16:40", status: "warning" },
  { id: 4, user: "v.lemes@vlssystems.com", action: "Geração de Relatório AI", asset: "Portfólio Global", time: "Ontem, 09:12", status: "success" },
  { id: 5, user: "admin@vlssystems.com", action: "Edição de Valor Venal", asset: "Vale Dourado", time: "05 Out, 15:55", status: "success" },
  { id: 6, user: "guest_user_1", action: "Acesso Não Autorizado", asset: "Repositório Seguro", time: "04 Out, 23:10", status: "danger" },
]

export default function LogsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Logs de Auditoria e Segurança</h1>
          <p className="text-muted-foreground">Monitoramento de integridade de dados e rastreamento de modificações.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <ShieldCheck className="w-4 h-4" />
            Verificar Integridade
          </Button>
        </div>
      </header>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="font-headline">Trilha de Auditoria (Immutable)</CardTitle>
                <CardDescription>Registro histórico de todas as interações com o sistema de governança.</CardDescription>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Pesquisar por usuário ou ação..."
                  className="pl-8"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuário</TableHead>
                  <TableHead>Ação Realizada</TableHead>
                  <TableHead>Ativo/Alvo</TableHead>
                  <TableHead>Data/Hora</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                          <User className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <span className="text-sm font-medium">{log.user}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{log.action}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{log.asset}</TableCell>
                    <TableCell className="text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {log.time}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {log.status === 'success' && <Badge className="bg-accent">Sucesso</Badge>}
                      {log.status === 'warning' && <Badge variant="secondary" className="bg-amber-100 text-amber-700">Aviso</Badge>}
                      {log.status === 'danger' && <Badge variant="destructive" className="animate-pulse">Crítico</Badge>}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="bg-muted/30 border-dashed">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                Relatório de Acessos Recentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs space-y-2 text-muted-foreground">
                <p>• 14 novos acessos de endereços IP conhecidos nas últimas 24h.</p>
                <p>• 2 tentativas de acesso bloqueadas por múltipla falha de autenticação.</p>
                <p>• Backup criptografado do banco de dados concluído com sucesso às 02:00.</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-muted/30 border-dashed">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent" />
                Protocolos de Segurança
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs space-y-2 text-muted-foreground">
                <p>• Acesso baseado em funções (RBAC) ativado.</p>
                <p>• Toda documentação rural possui carimbo de tempo blockchain-ready.</p>
                <p>• Criptografia AES-256 aplicada em repouso no Repositório Seguro.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
