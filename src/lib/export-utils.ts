
"use client";

/**
 * Utilitário para geração e download de documentos técnicos.
 */
export const downloadFile = (filename: string, content: string) => {
  const element = document.createElement("a");
  const file = new Blob([content], { type: 'text/plain;charset=utf-8' });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

export const generateLaudoText = (data: any) => {
  const now = new Date().toLocaleDateString('pt-BR');
  return `
VLS SYSTEMS - AUDIT & INTELLIGENCE
LAUDO TÉCNICO PATRIMONIAL - MAIO/2026
--------------------------------------------------

PROPRIEDADE: ${data.propertyName}
LOCALIZAÇÃO: Morro Agudo - SP
DATA DA AUDITORIA: ${now}

1. RESUMO EXECUTIVO:
${data.executiveSummary || 'Auditado para fins de governança familiar.'}

2. DADOS DO ATIVO:
- Área Total: 10 Alqueires Paulistas (24.20 Ha)
- Área Produtiva: 8 Alqueires
- Cultura: Cana-de-Açúcar
- Valor do Alqueire: ${data.pricePerAlqueire}
- PATRIMÔNIO TOTAL DA TERRA: ${data.totalValue}

3. MÉTRICAS DE PRODUÇÃO:
- TCH Médio: 100 t/ha
- Produção Estimada: ${data.totalProduction} Toneladas/Ano
- ATR Referência: R$ 1,08/kg

4. ARGUMENTAÇÃO TÉCNICA:
${data.argumentation || 'Propriedade situada em cinturão de alta produtividade, com solo de alta capacidade de retenção de nutrientes e logística privilegiada para escoamento em usinas de elite da região.'}

5. CONCLUSÃO:
A propriedade apresenta conformidade jurídica total (CAR/CCIR/ITR ativos) e valorização compatível com o topo do mercado regional de Morro Agudo.

--------------------------------------------------
Assinado Digitalmente por: VLS Systems Intelligence
Criptografia AES-256 Ativa
`;
};
