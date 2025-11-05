import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth-middleware'

// GET - Buscar contrato por ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withAuth(request, async (req, userId) => {
    try {
      const contrato = await prisma.contratoTrabalho.findUnique({
        where: { id: params.id },
        include: {
          colaborador: {
            select: {
              id: true,
              nomeRazaoSocial: true,
              cpfCnpj: true,
              tipo: true
            }
          },
          recebimentos: {
            orderBy: { dataRecebimento: 'desc' },
            take: 10
          },
          simulacoes: {
            orderBy: { criadoEm: 'desc' },
            take: 5
          }
        }
      })

      if (!contrato) {
        return NextResponse.json(
          { error: 'Contrato não encontrado' },
          { status: 404 }
        )
      }

      return NextResponse.json({ contrato })

    } catch (error) {
      console.error('Erro ao buscar contrato:', error)
      return NextResponse.json(
        { error: 'Erro ao buscar contrato' },
        { status: 500 }
      )
    }
  })
}

// PUT - Atualizar contrato
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withAuth(request, async (req, userId) => {
    try {
      const body = await request.json()
      const {
        tipoContrato,
        descricaoServico,
        aliquotaISS,
        cidadeExecucao,
        ativo
      } = body

      const contrato = await prisma.contratoTrabalho.update({
        where: { id: params.id },
        data: {
          tipoContrato,
          descricaoServico,
          aliquotaISS,
          cidadeExecucao,
          ativo
        },
        include: {
          colaborador: {
            select: {
              id: true,
              nomeRazaoSocial: true,
              cpfCnpj: true,
              tipo: true
            }
          }
        }
      })

      return NextResponse.json({ contrato })

    } catch (error) {
      console.error('Erro ao atualizar contrato:', error)
      return NextResponse.json(
        { error: 'Erro ao atualizar contrato' },
        { status: 500 }
      )
    }
  })
}

// DELETE - Deletar contrato
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withAuth(request, async (req, userId) => {
    try {
      await prisma.contratoTrabalho.delete({
        where: { id: params.id }
      })

      return NextResponse.json({ message: 'Contrato excluído com sucesso' })

    } catch (error) {
      console.error('Erro ao deletar contrato:', error)
      return NextResponse.json(
        { error: 'Erro ao deletar contrato' },
        { status: 500 }
      )
    }
  })
}
