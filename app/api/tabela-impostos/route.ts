import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth-middleware'

// GET - Listar tabela de impostos
export async function GET(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const { searchParams } = new URL(request.url)
      const tipoImposto = searchParams.get('tipoImposto')
      const aplicacaoRegional = searchParams.get('aplicacaoRegional')

      const where: any = {}
      if (tipoImposto) where.tipoImposto = tipoImposto
      if (aplicacaoRegional) where.aplicacaoRegional = aplicacaoRegional

      const impostos = await prisma.tabelaImposto.findMany({
        where,
        orderBy: [
          { aplicacaoRegional: 'asc' },
          { tipoImposto: 'asc' }
        ]
      })

      return NextResponse.json({ impostos })

    } catch (error) {
      console.error('Erro ao listar impostos:', error)
      return NextResponse.json(
        { error: 'Erro ao listar impostos' },
        { status: 500 }
      )
    }
  })
}

// POST - Criar entrada de imposto
export async function POST(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const body = await request.json()
      const {
        tipoImposto,
        aliquotaPadrao,
        aplicacaoRegional,
        vigencia
      } = body

      const imposto = await prisma.tabelaImposto.create({
        data: {
          tipoImposto,
          aliquotaPadrao,
          aplicacaoRegional,
          vigencia
        }
      })

      return NextResponse.json({ imposto }, { status: 201 })

    } catch (error) {
      console.error('Erro ao criar imposto:', error)
      return NextResponse.json(
        { error: 'Erro ao criar imposto' },
        { status: 500 }
      )
    }
  })
}
