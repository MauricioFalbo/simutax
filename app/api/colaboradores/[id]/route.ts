import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth-middleware'

// GET - Buscar colaborador por ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withAuth(request, async (req, userId) => {
    try {
      const colaborador = await prisma.colaborador.findUnique({
        where: { id: params.id },
        include: {
          user: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          },
          contratos: {
            include: {
              recebimentos: {
                select: {
                  id: true,
                  valorBruto: true,
                  valorLiquido: true,
                  dataRecebimento: true
                },
                orderBy: { dataRecebimento: 'desc' },
                take: 5
              }
            }
          },
          simulacoes: {
            select: {
              id: true,
              faturamento: true,
              periodoReferencia: true,
              criadoEm: true
            },
            orderBy: { criadoEm: 'desc' },
            take: 5
          }
        }
      })

      if (!colaborador) {
        return NextResponse.json(
          { error: 'Colaborador não encontrado' },
          { status: 404 }
        )
      }

      return NextResponse.json({ colaborador })

    } catch (error) {
      console.error('Erro ao buscar colaborador:', error)
      return NextResponse.json(
        { error: 'Erro ao buscar colaborador' },
        { status: 500 }
      )
    }
  })
}

// PUT - Atualizar colaborador
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withAuth(request, async (req, userId) => {
    try {
      const body = await request.json()
      const {
        tipo,
        cpfCnpj,
        nomeRazaoSocial,
        cidadeResidencia,
        uf,
        regimeTributario,
        incentivosZFM
      } = body

      // Verificar se colaborador existe
      const existing = await prisma.colaborador.findUnique({
        where: { id: params.id }
      })

      if (!existing) {
        return NextResponse.json(
          { error: 'Colaborador não encontrado' },
          { status: 404 }
        )
      }

      // Atualizar colaborador
      const colaborador = await prisma.colaborador.update({
        where: { id: params.id },
        data: {
          tipo,
          cpfCnpj,
          nomeRazaoSocial,
          cidadeResidencia,
          uf,
          regimeTributario,
          incentivosZFM
        },
        include: {
          user: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          }
        }
      })

      return NextResponse.json({ colaborador })

    } catch (error) {
      console.error('Erro ao atualizar colaborador:', error)
      return NextResponse.json(
        { error: 'Erro ao atualizar colaborador' },
        { status: 500 }
      )
    }
  })
}

// DELETE - Deletar colaborador
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withAuth(request, async (req, userId) => {
    try {
      // Verificar se colaborador existe
      const existing = await prisma.colaborador.findUnique({
        where: { id: params.id },
        include: {
          contratos: true,
          simulacoes: true,
          recebimentos: true
        }
      })

      if (!existing) {
        return NextResponse.json(
          { error: 'Colaborador não encontrado' },
          { status: 404 }
        )
      }

      // Verificar se tem dados relacionados
      if (existing.contratos.length > 0 || existing.simulacoes.length > 0 || existing.recebimentos.length > 0) {
        return NextResponse.json(
          { error: 'Não é possível excluir colaborador com contratos, simulações ou recebimentos vinculados' },
          { status: 400 }
        )
      }

      // Deletar colaborador
      await prisma.colaborador.delete({
        where: { id: params.id }
      })

      return NextResponse.json({ message: 'Colaborador excluído com sucesso' })

    } catch (error) {
      console.error('Erro ao deletar colaborador:', error)
      return NextResponse.json(
        { error: 'Erro ao deletar colaborador' },
        { status: 500 }
      )
    }
  })
}
