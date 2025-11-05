import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth-middleware'

// GET - Listar colaboradores
export async function GET(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const { searchParams } = new URL(request.url)
      const tipo = searchParams.get('tipo')
      const regimeTributario = searchParams.get('regimeTributario')

      const where: any = {}
      if (tipo) where.tipo = tipo
      if (regimeTributario) where.regimeTributario = regimeTributario

      const colaboradores = await prisma.colaborador.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          },
          contratos: {
            where: { ativo: true },
            select: {
              id: true,
              tipoContrato: true,
              descricaoServico: true,
              ativo: true
            }
          }
        },
        orderBy: { nomeRazaoSocial: 'asc' }
      })

      return NextResponse.json({ colaboradores })

    } catch (error) {
      console.error('Erro ao listar colaboradores:', error)
      return NextResponse.json(
        { error: 'Erro ao listar colaboradores' },
        { status: 500 }
      )
    }
  })
}

// POST - Criar colaborador
export async function POST(request: NextRequest) {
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
        incentivosZFM,
        vincularUsuario
      } = body

      // Validação
      if (!tipo || !cpfCnpj || !nomeRazaoSocial || !cidadeResidencia || !uf || !regimeTributario) {
        return NextResponse.json(
          { error: 'Campos obrigatórios faltando' },
          { status: 400 }
        )
      }

      // Verificar se CPF/CNPJ já existe
      const existing = await prisma.colaborador.findUnique({
        where: { cpfCnpj }
      })

      if (existing) {
        return NextResponse.json(
          { error: 'CPF/CNPJ já cadastrado' },
          { status: 400 }
        )
      }

      // Criar colaborador
      const colaborador = await prisma.colaborador.create({
        data: {
          tipo,
          cpfCnpj,
          nomeRazaoSocial,
          cidadeResidencia,
          uf,
          regimeTributario,
          incentivosZFM: incentivosZFM || false,
          userId: vincularUsuario ? userId : null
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

      return NextResponse.json({ colaborador }, { status: 201 })

    } catch (error) {
      console.error('Erro ao criar colaborador:', error)
      return NextResponse.json(
        { error: 'Erro ao criar colaborador' },
        { status: 500 }
      )
    }
  })
}
