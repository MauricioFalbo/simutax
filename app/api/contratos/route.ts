import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth-middleware'

// GET - Listar contratos
export async function GET(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const { searchParams } = new URL(request.url)
      const colaboradorId = searchParams.get('colaboradorId')
      const ativo = searchParams.get('ativo')

      const where: any = {}
      if (colaboradorId) where.colaboradorId = colaboradorId
      if (ativo !== null) where.ativo = ativo === 'true'

      const contratos = await prisma.contratoTrabalho.findMany({
        where,
        include: {
          colaborador: {
            select: {
              id: true,
              nomeRazaoSocial: true,
              cpfCnpj: true,
              tipo: true
            }
          }
        },
        orderBy: { ativo: 'desc' }
      })

      return NextResponse.json({ contratos })

    } catch (error) {
      console.error('Erro ao listar contratos:', error)
      return NextResponse.json(
        { error: 'Erro ao listar contratos' },
        { status: 500 }
      )
    }
  })
}

// POST - Criar contrato
export async function POST(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const body = await request.json()
      const {
        colaboradorId,
        tipoContrato,
        descricaoServico,
        aliquotaISS,
        cidadeExecucao,
        ativo
      } = body

      // Validação
      if (!colaboradorId || !tipoContrato || !descricaoServico || !cidadeExecucao) {
        return NextResponse.json(
          { error: 'Campos obrigatórios faltando' },
          { status: 400 }
        )
      }

      // Verificar se colaborador existe
      const colaborador = await prisma.colaborador.findUnique({
        where: { id: colaboradorId }
      })

      if (!colaborador) {
        return NextResponse.json(
          { error: 'Colaborador não encontrado' },
          { status: 404 }
        )
      }

      // Criar contrato
      const contrato = await prisma.contratoTrabalho.create({
        data: {
          colaboradorId,
          tipoContrato,
          descricaoServico,
          aliquotaISS: aliquotaISS || 5.0,
          cidadeExecucao,
          ativo: ativo !== undefined ? ativo : true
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

      return NextResponse.json({ contrato }, { status: 201 })

    } catch (error) {
      console.error('Erro ao criar contrato:', error)
      return NextResponse.json(
        { error: 'Erro ao criar contrato' },
        { status: 500 }
      )
    }
  })
}
