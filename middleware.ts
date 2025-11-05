import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Rotas públicas
  const publicPaths = ['/login', '/register']
  const { pathname } = request.nextUrl

  // Permitir rotas públicas e API
  if (publicPaths.includes(pathname) || pathname.startsWith('/api/')) {
    return NextResponse.next()
  }

  // Verificar se está autenticado (simplificado - em produção, validar o token)
  const authHeader = request.headers.get('authorization')

  // Para páginas protegidas, redirecionar para login se não autenticado
  if (!authHeader && pathname !== '/login' && pathname !== '/register') {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
