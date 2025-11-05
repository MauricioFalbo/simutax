import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth-middleware'

export async function GET(request: NextRequest) {
  return withAuth(request, async (req, userId) => {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          nome: true,
          email: true,
          createdAt: true,
          colaborador: {
            select: {
              id: true,
              tipo: true,
              cpfCnpj: true,
              nomeRazaoSocial: true,
              cidadeResidencia: true,
              uf: true,
              regimeTributario: true,
              incentivosZFM: true
            }
          }
        }
      })

      if (!user) {
        return NextResponse.json(
          { error: 'Usuário não encontrado' },
          { status: 404 }
        )
      }

      return NextResponse.json({ user })

    } catch (error) {
      console.error('Erro ao buscar usuário:', error)
      return NextResponse.json(
        { error: 'Erro ao buscar dados do usuário' },
        { status: 500 }
      )
    }
  })
}
