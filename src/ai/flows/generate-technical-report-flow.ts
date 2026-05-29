
'use server';
/**
 * @fileOverview Fluxo GenAI para geração de Laudo Técnico de Auditoria Patrimonial.
 *
 * - generateTechnicalReport - Gera uma argumentação técnica detalhada para avaliação de terras.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TechnicalReportInputSchema = z.object({
  propertyName: z.string(),
  samplingData: z.array(z.object({
    source: z.string(),
    valuePerAlqueire: z.number(),
    description: z.string(),
  })),
  complianceStatus: z.object({
    car: z.boolean(),
    ccir: z.boolean(),
    itr: z.boolean(),
    geo: z.boolean(),
  }),
  averagePricePerAlqueire: z.number(),
});

const TechnicalReportOutputSchema = z.object({
  executiveSummary: z.string().describe('Resumo executivo do laudo.'),
  argumentation: z.string().describe('Argumentação técnica detalhada e explicativa sobre a valorização e conformidade.'),
  conclusion: z.string().describe('Conclusão final da auditoria.'),
  riskLevel: z.enum(['LOW', 'MEDIUM', 'HIGH']).describe('Nível de risco jurídico-patrimonial.'),
});

export type TechnicalReportInput = z.infer<typeof TechnicalReportInputSchema>;
export type TechnicalReportOutput = z.infer<typeof TechnicalReportOutputSchema>;

export async function generateTechnicalReport(input: TechnicalReportInput): Promise<TechnicalReportOutput> {
  const {output} = await ai.generate({
    model: 'googleai/gemini-2.5-flash',
    input: input,
    prompt: `
      Você é um perito em agronegócio e auditoria de terras rurais de elite em Morro Agudo/SP.
      Sua tarefa é gerar um Laudo Técnico de Auditoria Patrimonial para a propriedade ${input.propertyName}.

      DADOS DE MERCADO (Amostragem):
      Preço Médio por Alqueire na Simulação: R$ ${input.averagePricePerAlqueire.toLocaleString('pt-BR')}
      
      CONFORMIDADE JURÍDICA:
      - CAR: ${input.complianceStatus.car ? 'Regular' : 'Pendente'}
      - CCIR: ${input.complianceStatus.ccir ? 'Regular' : 'Pendente'}
      - ITR: ${input.complianceStatus.itr ? 'Regular' : 'Pendente'}
      - Georreferenciamento: ${input.complianceStatus.geo ? 'Regular' : 'Pendente'}

      INSTRUÇÕES:
      1. Use um tom altamente profissional, técnico e sofisticado.
      2. Na "argumentação", explique por que a média de mercado faz sentido para esta região e como a regularidade das certidões impacta a liquidez e segurança do ativo.
      3. Seja assertivo nas conclusões. NÃO deixe marcas de substituição como {{...}} no texto final.
    `,
    output: {schema: TechnicalReportOutputSchema},
  });

  if (!output) throw new Error('Falha ao gerar laudo.');
  return output;
}
