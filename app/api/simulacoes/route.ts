import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth-middleware'
import { calcularImpostosLucroPresumido } from '@/lib/calculo-fiscal'

// GET - Listar simulações
export async function GET(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const { searchParams } = new URL(request.url)
      const colaboradorId = searchParams.get('colaboradorId')
      const contratoId = searchParams.get('contratoId')

      const where: any = {}
      if (colaboradorId) where.colaboradorId = colaboradorId
      if (contratoId) where.contratoId = contratoId

      const simulacoes = await prisma.simulacaoFiscal.findMany({
        where,
        include: {
          colaborador: {
            select: {
              id: true,
              nomeRazaoSocial: true,
              cpfCnpj: true,
              tipo: true,
              incentivosZFM: true
            }
          },
          contrato: {
            select: {
              id: true,
              tipoContrato: true,
              descricaoServico: true,
              cidadeExecucao: true
            }
          },
          resultadoSimulacao: true
        },
        orderBy: { criadoEm: 'desc' }
      })

      return NextResponse.json({ simulacoes })

    } catch (error) {
      console.error('Erro ao listar simulações:', error)
      return NextResponse.json(
        { error: 'Erro ao listar simulações' },
        { status: 500 }
      )
    }
  })
}

// POST - Criar simulação e calcular impostos
export async function POST(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const body = await request.json()
      const {
        colaboradorId,
        contratoId,
        faturamento,
        aliquotaISS,
        presuncaoLucroIR,
        presuncaoLucroCSLL,
        periodoReferencia
      } = body

      // Validação
      if (!colaboradorId || !contratoId || !faturamento || !periodoReferencia) {
        return NextResponse.json(
          { error: 'Campos obrigatórios faltando' },
          { status: 400 }
        )
      }

      // Buscar colaborador e contrato
      const colaborador = await prisma.colaborador.findUnique({
        where: { id: colaboradorId }
      })

      const contrato = await prisma.contratoTrabalho.findUnique({
        where: { id: contratoId }
      })

      if (!colaborador || !contrato) {
        return NextResponse.json(
          { error: 'Colaborador ou contrato não encontrado' },
          { status: 404 }
        )
      }

      // Usar alíquota ISS do contrato se não fornecida
      const issAliquota = aliquotaISS || Number(contrato.aliquotaISS)

      // Calcular impostos
      const resultado = calcularImpostosLucroPresumido({
        faturamento: Number(faturamento),
        aliquotaISS: issAliquota,
        presuncaoLucroIR: presuncaoLucroIR || 32,
        presuncaoLucroCSLL: presuncaoLucroCSLL || 32,
        incentivosZFM: colaborador.incentivosZFM,
        periodoTrimestral: periodoReferencia.toLowerCase().includes('trimestre')
      })

      // Criar simulação
      const simulacao = await prisma.simulacaoFiscal.create({
        data: {
          colaboradorId,
          contratoId,
          faturamento,
          aliquotaISS: issAliquota,
          presuncaoLucroIR: presuncaoLucroIR || 32,
          presuncaoLucroCSLL: presuncaoLucroCSLL || 32,
          periodoReferencia,
          resultadoSimulacao: {
            create: {
              aliquotaIRPJ: resultado.aliquotaIRPJ,
              aliquotaCSLL: resultado.aliquotaCSLL,
              aliquotaPIS: resultado.aliquotaPIS,
              aliquotaCOFINS: resultado.aliquotaCOFINS,
              aliquotaISS: resultado.aliquotaISS,
              valorIRPJ: resultado.valorIRPJ,
              valorCSLL: resultado.valorCSLL,
              valorAdicionalIRPJ: resultado.valorAdicionalIRPJ,
              valorPIS: resultado.valorPIS,
              valorCOFINS: resultado.valorCOFINS,
              valorISS: resultado.valorISS,
              totalImpostosDevidos: resultado.totalImpostosDevidos,
              receitaLiquida: resultado.receitaLiquida,
              percentualTributacao: resultado.percentualTributacao,
              valorLiquidoCreditar: resultado.valorLiquidoCreditar,
              valorTotalAPagar: resultado.valorTotalAPagar,
              prazoPagamento90Dias: resultado.prazoPagamento90Dias,
              prazoPagamento30Dias: resultado.prazoPagamento30Dias
            }
          }
        },
        include: {
          colaborador: {
            select: {
              id: true,
              nomeRazaoSocial: true,
              cpfCnpj: true,
              tipo: true,
              incentivosZFM: true
            }
          },
          contrato: {
            select: {
              id: true,
              tipoContrato: true,
              descricaoServico: true,
              cidadeExecucao: true
            }
          },
          resultadoSimulacao: true
        }
      })

      return NextResponse.json({ simulacao }, { status: 201 })

    } catch (error) {
      console.error('Erro ao criar simulação:', error)
      return NextResponse.json(
        { error: 'Erro ao criar simulação' },
        { status: 500 }
      )
    }
  })
}
