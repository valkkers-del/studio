
"use client"

import { useState } from "react"
import { 
  ShieldCheck, 
  Folder, 
  File, 
  Upload, 
  MoreVertical, 
  Download, 
  Share2, 
  Trash2,
  Lock,
  Search
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const documents = [
  { id: 1, name: "Matrícula - Fazenda Sol Poente.pdf", size: "2.4 MB", date: "12/09/2023", category: "Jurídico" },
  { id: 2, name: "Certificado CAR - Recanto da Serra.pdf", size: "1.1 MB", date: "05/10/2023", category: "Ambiental" },
  { id: 3, name: "Comprovante ITR 2023.pdf", size: "450 KB", date: "28/08/2023", category: "Tributário" },
  { id: 4, name: "Laudo de Solo - Vale Dourado.docx", size: "5.7 MB", date: "01/10/2023", category: "Técnico" },
  { id: 5, name: "Contrato de Arrendamento.pdf", size: "3.2 MB", date: "15/09/2023", category: "Contratual" },
]

export default function RepositoryPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredDocs = documents.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Repositório em Nuvem Segura</h1>
          <p className="text-muted-foreground">Armazenamento dedicado para documentação rural sensível com controle de acesso.</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-primary gap-2">
            <Upload className="w-4 h-4" />
            Fazer Upload
          </Button>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-4">
        <aside className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold">Pastas</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <nav className="flex flex-col">
                <Button variant="ghost" className="justify-start gap-3 rounded-none border-l-2 border-l-accent bg-accent/5">
                  <Folder className="w-4 h-4 text-accent" />
                  Todos os Arquivos
                </Button>
                <Button variant="ghost" className="justify-start gap-3 rounded-none border-l-2 border-l-transparent">
                  <Folder className="w-4 h-4 text-muted-foreground" />
                  Jurídico
                </Button>
                <Button variant="ghost" className="justify-start gap-3 rounded-none border-l-2 border-l-transparent">
                  <Folder className="w-4 h-4 text-muted-foreground" />
                  Ambiental
                </Button>
                <Button variant="ghost" className="justify-start gap-3 rounded-none border-l-2 border-l-transparent">
                  <Folder className="w-4 h-4 text-muted-foreground" />
                  Tributário
                </Button>
              </nav>
            </CardContent>
          </Card>

          <Card className="bg-primary text-white">
            <CardContent className="p-6 text-center space-y-4">
              <Lock className="w-8 h-8 mx-auto opacity-50" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold">Criptografia Ativa</h4>
                <p className="text-[10px] text-white/60">Seus dados estão protegidos com padrão bancário AES-256.</p>
              </div>
            </CardContent>
          </Card>
        </aside>

        <section className="md:col-span-3 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Pesquisar arquivos..."
                className="pl-8 bg-muted/30"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-accent" />
              Acesso Restrito
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.map((doc) => (
              <Card key={doc.id} className="group hover:border-accent transition-colors">
                <CardHeader className="p-4 flex flex-row items-start justify-between space-y-0">
                  <div className="w-10 h-12 bg-muted/50 rounded flex items-center justify-center">
                    <File className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="gap-2">
                        <Download className="w-4 h-4" /> Download
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2">
                        <Share2 className="w-4 h-4" /> Compartilhar
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 text-destructive">
                        <Trash2 className="w-4 h-4" /> Excluir
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <h3 className="text-sm font-bold truncate mb-1" title={doc.name}>{doc.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-[10px] py-0">{doc.category}</Badge>
                    <span className="text-[10px] text-muted-foreground">{doc.size}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Modificado em {doc.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
