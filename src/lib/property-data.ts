// Property Data Constants - SÍTIO PONTE ALTA - GLEBA 1C
// Dados Técnicos Precisos conforme Padrão Agro-SP
export const PROPERTY_DATA = {
  name: "SÍTIO PONTE ALTA – GLEBA 1C",
  location: "Município de Morro Agudo – SP",
  totalAreaHectares: 24.2042,
  totalAreaAlqueires: 10, // 1 Alqueire Paulista = 2.4204 ha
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

// Market Data Simulation - Valores Reais de Mercado para Morro Agudo/SP (2024)
export const getMarketData = () => {
  // Em Morro Agudo, terras de alta aptidão para cana variam de R$ 180k a R$ 250k por alqueire
  const baseAlqueireValue = 220000; 
  const variance = Math.random() * 15000; // Pequena oscilação de mercado
  
  return {
    pricePerAlqueire: baseAlqueireValue + variance,
    totalPatrimonialValue: (baseAlqueireValue + variance) * PROPERTY_DATA.totalAreaAlqueires,
    pricePerTonCana: 152.40 + (Math.random() * 5), // Valor Consecana aproximado com ATR alto
    regionalResearch: [
      { source: "Imobiliária Regional Morro Agudo", value: 235000 },
      { source: "Avaliadora Agro Ribeirão Preto", value: 210000 },
      { source: "Pesquisa de Mercado Rural (Média)", value: 220000 }
    ]
  }
}

// Ticker Data - Cotações de Commodities Reais B3/Consecana
export const getTickerData = () => [
  { name: "Açúcar (NY11)", price: 23.15, up: true },
  { name: "Etanol Hidratado (CEPEA)", price: 2.92, up: true },
  { name: "Cana Consecana (ATR 141kg)", price: 154.20, up: true },
]

// Production Data - Cana de Açúcar (Performance de Elite)
export const getProductionData = () => {
  // Média de alta performance em SP: 95 Toneladas por Hectare (TCH)
  const tonsPerHectare = 95;
  const totalProductionAnnual = tonsPerHectare * PROPERTY_DATA.totalAreaHectares;
  const tonsPerAlqueire = totalProductionAnnual / PROPERTY_DATA.totalAreaAlqueires;
  
  return {
    yieldPerHectare: tonsPerHectare,
    yieldPerAlqueire: tonsPerAlqueire,
    totalProduction: totalProductionAnnual, // Total produzido em 1 ano nos 10 alqueires
    atrStatus: 141.5 + (Math.random() * 2),
    harvestStatus: "Pronto para Corte",
    riskLevel: "Zero"
  }
}

// NDVI Data Simulation - Índice de Vigor Vegetativo
export const getNDVIData = () => ({
  average: 0.81 + Math.random() * 0.05,
  healthStatus: 'Excelente',
  history: [
    { name: 'Jan', val: 0.72 },
    { name: 'Fev', val: 0.75 },
    { name: 'Mar', val: 0.79 },
    { name: 'Abr', val: 0.82 },
    { name: 'Mai', val: 0.85 },
    { name: 'Jun', val: 0.88 },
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
