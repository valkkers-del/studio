// Property Data Constants - SÍTIO PONTE ALTA - GLEBA 1C
// Atualização Técnica: MAIO/2026 - Padrão Morro Agudo/SP

export const PROPERTY_DATA = {
  name: "SÍTIO PONTE ALTA – GLEBA 1C",
  location: "Município de Morro Agudo – SP",
  totalAreaHectares: 24.2042,
  totalAreaAlqueires: 10, // 1 Alqueire Paulista = 2.4204 ha
  productiveAreaAlqueires: 8, // Área descontando APP/Reserva/Estradas
  productiveAreaHectares: 8 * 2.4204,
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
  // Referências de Valor da Terra (R$ por Alqueire)
  // Mín: 300k | Méd: 375k | Máx: 450k
  const baseAlqueireValue = 450000; 
  
  return {
    pricePerAlqueire: baseAlqueireValue,
    totalPatrimonialValue: baseAlqueireValue * PROPERTY_DATA.totalAreaAlqueires,
    pricePerTonCana: 155.00, // Preço Médio Estimado
    atrReference: 1.08, // R$/kg ATR
    regionalResearch: [
      { source: "Referência Máxima Mercado", value: 450000, desc: "Terras de Alta Aptidão" },
      { source: "Média Regional Morro Agudo", value: 375000, desc: "Média 2026" },
      { source: "Referência Mínima Conservadora", value: 300000, desc: "Base Avaliação" }
    ]
  }
}

// Arrendamento Data
export const getLeaseData = () => {
  const annualRevenue = 80000;
  const revenuePerAlqueire = annualRevenue / PROPERTY_DATA.productiveAreaAlqueires;
  
  let classification = "Abaixo do Mercado";
  if (revenuePerAlqueire >= 7000 && revenuePerAlqueire <= 10000) classification = "Dentro da Média";
  if (revenuePerAlqueire > 10000) classification = "Acima da Média";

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
  { name: "ATR Ref. (kg)", price: 1.08, up: true },
  { name: "Cana Méd. (Ton)", price: 155.00, up: true },
  { name: "Arrend. Alq (Méd)", price: 8470.00, up: false },
]

// Production Data - Baseado em Área Produtiva (8 Alqueires)
export const getProductionData = () => {
  // Produtividade: 75 (Cons) | 83 (Méd) | 100 (Exc) t/ha
  const yieldPerHectare = 83; // Média
  const totalProductionAnnual = yieldPerHectare * PROPERTY_DATA.productiveAreaHectares;
  const tonsPerAlqueire = totalProductionAnnual / PROPERTY_DATA.productiveAreaAlqueires;
  
  return {
    yieldPerHectare,
    yieldPerAlqueire: tonsPerAlqueire, // ~201 t/alq
    totalProduction: totalProductionAnnual, 
    harvestStatus: "Monitoramento Ativo",
    riskLevel: "Baixo"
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
