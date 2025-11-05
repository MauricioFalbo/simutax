import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth-middleware'

// GET - Listar comissões
export async function GET(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const { searchParams } = new URL(request.url)
      const recebimentoId = searchParams.get('recebimentoId')
      const vendedor = searchParams.get('vendedor')

      const where: any = {}
      if (recebimentoId) where.recebimentoId = recebimentoId
      if (vendedor) where.vendedor = { contains: vendedor, mode: 'insensitive' }

      const comissoes = await prisma.pagamentoComissao.findMany({
        where,
        include: {
          recebimento: {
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
                  descricaoServico: true
                }
              }
            }
          }
        },
        orderBy: { dataPagamento: 'desc' }
      })

      return NextResponse.json({ comissoes })

    } catch (error) {
      console.error('Erro ao listar comissões:', error)
      return NextResponse.json(
        { error: 'Erro ao listar comissões' },
        { status: 500 }
      )
    }
  })
}

// POST - Criar comissão
export async function POST(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const body = await request.json()
      const {
        recebimentoId,
        vendedor,
        percentualComissao,
        valorComissao,
        dataPagamento
      } = body

      const comissao = await prisma.pagamentoComissao.create({
        data: {
          recebimentoId,
          vendedor,
          percentualComissao,
          valorComissao,
          dataPagamento: new Date(dataPagamento)
        },
        include: {
          recebimento: {
            include: {
              colaborador: true,
              contrato: true
            }
          }
        }
      })

      return NextResponse.json({ comissao }, { status: 201 })

    } catch (error) {
      console.error('Erro ao criar comissão:', error)
      return NextResponse.json(
        { error: 'Erro ao criar comissão' },
        { status: 500 }
      )
    }
  })
}
