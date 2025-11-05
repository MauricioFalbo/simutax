import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth-middleware'

// GET - Listar recebimentos
export async function GET(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const { searchParams } = new URL(request.url)
      const colaboradorId = searchParams.get('colaboradorId')
      const contratoId = searchParams.get('contratoId')

      const where: any = {}
      if (colaboradorId) where.colaboradorId = colaboradorId
      if (contratoId) where.contratoId = contratoId

      const recebimentos = await prisma.recebimento.findMany({
        where,
        include: {
          colaborador: {
            select: {
              id: true,
              nomeRazaoSocial: true,
              cpfCnpj: true
            }
          },
          contrato: {
            select: {
              id: true,
              tipoContrato: true,
              descricaoServico: true
            }
          },
          comissoes: true
        },
        orderBy: { dataRecebimento: 'desc' }
      })

      return NextResponse.json({ recebimentos })

    } catch (error) {
      console.error('Erro ao listar recebimentos:', error)
      return NextResponse.json(
        { error: 'Erro ao listar recebimentos' },
        { status: 500 }
      )
    }
  })
}

// POST - Criar recebimento
export async function POST(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const body = await request.json()
      const {
        contratoId,
        colaboradorId,
        numeroNotaFiscal,
        dataRecebimento,
        valorBruto,
        valorLiquido,
        valorRetido,
        valorComissao
      } = body

      const recebimento = await prisma.recebimento.create({
        data: {
          contratoId,
          colaboradorId,
          numeroNotaFiscal,
          dataRecebimento: new Date(dataRecebimento),
          valorBruto,
          valorLiquido,
          valorRetido,
          valorComissao
        },
        include: {
          colaborador: true,
          contrato: true,
          comissoes: true
        }
      })

      return NextResponse.json({ recebimento }, { status: 201 })

    } catch (error) {
      console.error('Erro ao criar recebimento:', error)
      return NextResponse.json(
        { error: 'Erro ao criar recebimento' },
        { status: 500 }
      )
    }
  })
}
