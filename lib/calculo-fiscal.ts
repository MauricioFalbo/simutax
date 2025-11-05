import { Decimal } from '@prisma/client/runtime/library'

export interface CalculoFiscalInput {
  faturamento: number
  aliquotaISS: number
  presuncaoLucroIR?: number
  presuncaoLucroCSLL?: number
  incentivosZFM?: boolean
  periodoTrimestral?: boolean
}

export interface ResultadoCalculoFiscal {
  aliquotaIRPJ: number
  aliquotaCSLL: number
  aliquotaPIS: number
  aliquotaCOFINS: number
  aliquotaISS: number
  valorIRPJ: number
  valorCSLL: number
  valorAdicionalIRPJ: number
  valorPIS: number
  valorCOFINS: number
  valorISS: number
  totalImpostosDevidos: number
  receitaLiquida: number
  percentualTributacao: number
  valorLiquidoCreditar: number
  valorTotalAPagar: number
  prazoPagamento90Dias: number
  prazoPagamento30Dias: number
}

/**
 * Calcula impostos para regime de Lucro Presumido
 * Focado em Manaus/Zona Franca com possíveis benefícios fiscais
 */
export function calcularImpostosLucroPresumido(input: CalculoFiscalInput): ResultadoCalculoFiscal {
  const {
    faturamento,
    aliquotaISS,
    presuncaoLucroIR = 32, // 32% para serviços
    presuncaoLucroCSLL = 32, // 32% para serviços
    incentivosZFM = false,
    periodoTrimestral = false
  } = input

  // Base de cálculo IRPJ e CSLL (sobre lucro presumido)
  const baseIRPJ = faturamento * (presuncaoLucroIR / 100)
  const baseCSLL = faturamento * (presuncaoLucroCSLL / 100)

  // Alíquotas padrão
  const aliqIRPJ = 15 // 15%
  const aliqCSLL = 9 // 9%
  const aliqPIS = incentivosZFM ? 0 : 0.65 // Isenção para ZFM
  const aliqCOFINS = incentivosZFM ? 0 : 3 // Isenção para ZFM
  const aliqISS = aliquotaISS // Variável por cidade

  // Cálculo dos impostos
  let valorIRPJ = baseIRPJ * (aliqIRPJ / 100)
  const valorCSLL = baseCSLL * (aliqCSLL / 100)
  const valorPIS = faturamento * (aliqPIS / 100)
  const valorCOFINS = faturamento * (aliqCOFINS / 100)
  const valorISS = faturamento * (aliqISS / 100)

  // Adicional de IRPJ (10% sobre o que exceder R$ 60.000 no trimestre ou R$ 20.000 no mês)
  const limiteAdicional = periodoTrimestral ? 60000 : 20000
  let valorAdicionalIRPJ = 0

  if (baseIRPJ > limiteAdicional) {
    valorAdicionalIRPJ = (baseIRPJ - limiteAdicional) * 0.10
  }

  // Total de impostos
  const totalImpostosDevidos = valorIRPJ + valorCSLL + valorAdicionalIRPJ + valorPIS + valorCOFINS + valorISS

  // Receita líquida
  const receitaLiquida = faturamento - totalImpostosDevidos

  // Percentual de tributação
  const percentualTributacao = (totalImpostosDevidos / faturamento) * 100

  // Valores líquidos (considerando prazos de pagamento)
  const valorLiquidoCreditar = receitaLiquida
  const valorTotalAPagar = totalImpostosDevidos

  // Cálculo com desconto de juros por prazo (simplificado)
  const prazoPagamento90Dias = receitaLiquida * 1.02 // 2% de juros/desconto
  const prazoPagamento30Dias = receitaLiquida * 1.005 // 0.5% de juros/desconto

  return {
    aliquotaIRPJ: aliqIRPJ,
    aliquotaCSLL: aliqCSLL,
    aliquotaPIS: aliqPIS,
    aliquotaCOFINS: aliqCOFINS,
    aliquotaISS: aliqISS,
    valorIRPJ: Number(valorIRPJ.toFixed(2)),
    valorCSLL: Number(valorCSLL.toFixed(2)),
    valorAdicionalIRPJ: Number(valorAdicionalIRPJ.toFixed(2)),
    valorPIS: Number(valorPIS.toFixed(2)),
    valorCOFINS: Number(valorCOFINS.toFixed(2)),
    valorISS: Number(valorISS.toFixed(2)),
    totalImpostosDevidos: Number(totalImpostosDevidos.toFixed(2)),
    receitaLiquida: Number(receitaLiquida.toFixed(2)),
    percentualTributacao: Number(percentualTributacao.toFixed(2)),
    valorLiquidoCreditar: Number(valorLiquidoCreditar.toFixed(2)),
    valorTotalAPagar: Number(valorTotalAPagar.toFixed(2)),
    prazoPagamento90Dias: Number(prazoPagamento90Dias.toFixed(2)),
    prazoPagamento30Dias: Number(prazoPagamento30Dias.toFixed(2))
  }
}
