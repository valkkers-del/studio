// Property Data Constants - SÍTIO PONTE ALTA - GLEBA 1C
export const PROPERTY_DATA = {
  name: "SÍTIO PONTE ALTA – GLEBA 1C",
  location: "Município de Morro Agudo – SP",
  totalAreaHectares: 24.2042,
  totalAreaAlqueires: 10, // 1 Alqueire Paulista = 2.42 ha
  carRegistry: "SP-3531902-979F.2A2F.5F94.4D89.B25C.5DE0.04EC.2BEB",
  matriculaNumber: "5633",
  cartorio: "Cartório de Morro Agudo/SP",
  commodity: "Cana-de-Açúcar",
  centroidCoords: {
    lat: "20°40'10,86\" S",
    lng: "48°07'30,15\" O",
    latDecimal: -20.669683,
    lngDecimal: -48.125042
  }
}

// Market Data Simulation - Pesquisa Regional para o Simulador
export const getMarketData = () => {
  const baseAlqueireValue = 92000;
  const variance = Math.random() * 5000;
  
  return {
    pricePerAlqueire: baseAlqueireValue + variance,
    totalPatrimonialValue: (baseAlqueireValue + variance) * PROPERTY_DATA.totalAreaAlqueires,
    pricePerTonCana: 145.50 + (Math.random() * 10),
    regionalResearch: [
      { source: "Imobiliária Regional A", value: 95000 },
      { source: "Avaliadora Agro B", value: 89000 },
      { source: "Negócios Rurais C", value: 92500 }
    ]
  }
}

// Ticker Data - Cotações de Commodities (Array para o componente MarketTicker)
export const getTickerData = () => [
  { name: "Açúcar (NY11)", price: 22.45, up: true },
  { name: "Etanol Hidratado (ESALQ)", price: 2.85, up: false },
  { name: "Cana-de-Açúcar (CONSECANA)", price: 148.90, up: true },
]

// Production Data - Cana de Açúcar
export const getProductionData = () => {
  const tonsPerHectare = 85 + (Math.random() * 10);
  const tonsPerAlqueire = tonsPerHectare * 2.42;
  
  return {
    yieldPerHectare: tonsPerHectare,
    yieldPerAlqueire: tonsPerAlqueire,
    totalProduction: tonsPerAlqueire * PROPERTY_DATA.totalAreaAlqueires,
    atrStatus: 142 + (Math.random() * 5),
    harvestStatus: "Em Desenvolvimento",
    riskLevel: "Baixo"
  }
}

// NDVI Data Simulation
export const getNDVIData = () => ({
  average: 0.72 + Math.random() * 0.1,
  healthStatus: 'Saudável',
  history: [
    { name: 'Jan', val: 0.65 },
    { name: 'Fev', val: 0.68 },
    { name: 'Mar', val: 0.72 },
    { name: 'Abr', val: 0.75 },
    { name: 'Mai', val: 0.78 },
    { name: 'Jun', val: 0.82 },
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
