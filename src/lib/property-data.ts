
// Property Data Constants
export const PROPERTY_DATA = {
  name: "SÍTIO PONTE ALTA – GLEBA 1C",
  location: "Município de Morro Agudo – SP",
  totalArea: 24.2042, // hectares
  totalAreaAlqueires: 10, // Alqueires Paulistas
  carRegistry: "SP-3531902-979F.2A2F.5F94.4D89.B25C.5DE0.04EC.2BEB",
  matriculaNumber: "5633",
  cartorio: "Cartório de Morro Agudo/SP",
  centroidCoords: {
    lat: "20°40'10,86\" S",
    lng: "48°07'30,15\" O",
    latDecimal: -20.669683,
    lngDecimal: -48.125042
  },
  monitoringPinCoords: {
    lat: "20°39'51.9\"S",
    lng: "48°07'26.9\"W",
    latDecimal: -20.664417,
    lngDecimal: -48.124139
  }
}

// Market Data Simulation
export const getMarketData = () => [
  { name: "Cana-de-Açúcar", price: 140 + Math.random() * 20, unit: "ton", up: Math.random() > 0.4 },
  { name: "Boi Gordo", price: 245 + Math.random() * 15, unit: "@", up: Math.random() > 0.5 },
  { name: "Milho (Saca)", price: 62 + Math.random() * 5, unit: "sc", up: Math.random() > 0.3 }
]

// NDVI Data Simulation
export const getNDVIData = () => ({
  average: 0.65 + Math.random() * 0.2,
  glebaC: 0.68 + Math.random() * 0.15,
  healthStatus: Math.random() > 0.3 ? 'Saudável' : 'Estresse',
  history: [
    { name: 'Seg', val: 0.65 + Math.random() * 0.1 },
    { name: 'Ter', val: 0.68 + Math.random() * 0.1 },
    { name: 'Qua', val: 0.72 + Math.random() * 0.1 },
    { name: 'Qui', val: 0.70 + Math.random() * 0.1 },
    { name: 'Sex', val: 0.75 + Math.random() * 0.1 },
    { name: 'Sáb', val: 0.82 + Math.random() * 0.1 },
    { name: 'Dom', val: 0.84 + Math.random() * 0.1 },
  ]
})

// Environmental Compliance Data
export const getEnvironmentalData = () => [
  { label: "CAR", status: "Regularizado", date: "Jan 2024", registry: PROPERTY_DATA.carRegistry },
  { label: "CCIR", status: "Regularizado", date: "Dez 2023", registry: "Ativo" },
  { label: "ITR", status: "Em Análise", date: "Aguardando", registry: "Pendente 2024" },
  { label: "Georref.", status: "Regularizado", date: "Fev 2024", registry: "Certificado" },
]

// Production Data
export const getProductionData = () => [
  { label: "Produtividade", value: (84 + Math.random() * 5).toFixed(1), unit: "t/ha", color: "text-accent" },
  { label: "Umidade Solo", value: (20 + Math.random() * 10).toFixed(0), unit: "%", color: "text-blue-400" },
  { label: "Área Total", value: PROPERTY_DATA.totalArea.toFixed(1), unit: "ha", color: "text-primary" },
  { label: "Risco Patrim.", value: "Baixo", unit: "", color: "text-accent" },
]

// Formatters
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value)
}

export const formatNumber = (value: number, decimals = 2): string => {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value)
}
