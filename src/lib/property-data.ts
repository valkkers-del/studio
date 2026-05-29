
// Property Data Constants - SÍTIO PONTE ALTA - GLEBA 1C
// Atualização Técnica Rigorosa: MAIO/2026 - Padrão Morro Agudo/SP

export const PROPERTY_DATA = {
  name: "SÍTIO PONTE ALTA – GLEBA 1C",
  location: "Morro Agudo – SP",
  totalAreaHectares: 24.2042,
  totalAreaAlqueires: 10, // 1 Alqueire Paulista = 2.4204 ha
  productiveAreaAlqueires: 8, // Área plantável efetiva
  productiveAreaHectares: 8 * 2.4204, // ~19.36 ha
  carRegistry: "SP-3531902-979F.2A2F.5F94.4D89.B25C.5DE0.04EC.2BEB",
  matriculaNumber: "5633",
  cartorio: "Cartório de Morro Agudo/SP",
  commodity: "Cana-de-Açúcar",
  region: "Ribeirão Preto / Morro Agudo",
  centroidCoords: {
    lat: "20°40'10,86\" S",
    lng: "48°07'30,15\" O",
    latDecimal: -20.669683,
    lngDecimal: -48.125042
  }
}

// Market Data Simulation - Referências Oficiais MAIO/2026
export const getMarketData = () => {
  // Conforme tabela: Máximo R$ 450.000 por alqueire para terras de elite
  const baseAlqueireValue = 450000; 
  
  return {
    pricePerAlqueire: baseAlqueireValue,
    totalPatrimonialValue: baseAlqueireValue * PROPERTY_DATA.totalAreaAlqueires,
    pricePerTonCana: 155.00, // Preço Médio Estimado
    atrReference: 1.08, // R$/kg ATR
    regionalResearch: [
      { source: "Elite Morro Agudo (Amostragem)", value: 450000, desc: "Terras Roxas de Alta Performance" },
      { source: "Média Regional Consecana", value: 375000, desc: "Referência Maio/2026" },
      { source: "Mínimo Agrícola Conservador", value: 300000, desc: "Base para Inventário" }
    ]
  }
}

// Arrendamento Data - Baseado em Receita Real de R$ 80.000/ano em 8 Alq
export const getLeaseData = () => {
  const annualRevenue = 80000;
  const revenuePerAlqueire = annualRevenue / PROPERTY_DATA.productiveAreaAlqueires;
  
  let classification = "Abaixo do Mercado";
  if (revenuePerAlqueire >= 7000 && revenuePerAlqueire <= 10000) classification = "Dentro da Média";
  if (revenuePerAlqueire > 10000) classification = "Acima da Média / Alta";

  return {
    annualRevenue,
    revenuePerAlqueire,
    classification,
    marketLow: 6050,
    marketMed: 8470,
    marketHigh: 12100
  }
}

// Ticker Data - Cotações Reais B3/Consecana
export const getTickerData = () => [
  { name: "ATR Consecana (kg)", price: 1.08, up: true },
  { name: "Cana-de-Açúcar (Ton)", price: 155.00, up: true },
  { name: "Etanol Hidratado (m³)", price: 2450.00, up: false },
]

// Production Data - Baseado em Área Produtiva (8 Alqueires) nível EXCELENTE
export const getProductionData = () => {
  // Conforme tabela: Excelente = 100 t/ha ou 242 t/alqueire
  const yieldPerHectare = 100; 
  const yieldPerAlqueire = 242;
  const totalProductionAnnual = yieldPerAlqueire * PROPERTY_DATA.productiveAreaAlqueires; // 242 * 8 = 1936
  
  return {
    yieldPerHectare,
    yieldPerAlqueire,
    totalProduction: totalProductionAnnual, 
    harvestStatus: "Monitoramento Ativo - Elite",
    riskLevel: "Zero (Patrimônio Blindado)"
  }
}

// NDVI Data Simulation
export const getNDVIData = () => ({
  average: 0.82,
  healthStatus: 'Vigoroso',
  history: [
    { name: 'Jan', val: 0.78 },
    { name: 'Fev', val: 0.79 },
    { name: 'Mar', val: 0.81 },
    { name: 'Abr', val: 0.82 },
    { name: 'Mai', val: 0.83 },
  ]
})

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2
  }).format(value)
}

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    maximumFractionDigits: 1
  }).format(value)
}
