# Simutax - Simulador Fiscal Manaus

Este projeto é um simulador de cálculos fiscais focado na região de Manaus (Zona Franca do Amazonas).

## Stack Tecnológica
- Next.js 14 com App Router
- TypeScript
- TailwindCSS v3
- Prisma com PostgreSQL
- Autenticação JWT (jsonwebtoken + bcryptjs)
- React Query (@tanstack/react-query) para state management de server state
- Zustand para state management local

## Estrutura do Projeto
- `/app` - App Router do Next.js
- `/app/api` - API Routes (REST)
- `/components` - Componentes React reutilizáveis
- `/lib` - Utilitários e configurações (prisma, jwt, auth-middleware, calculo-fiscal)
- `/prisma` - Schema e migrations do Prisma
- `/stores` - Stores do Zustand (authStore)
- `/types` - Definições de tipos TypeScript

## Domínios Principais
- **Usuários e Autenticação** - JWT com refresh token
- **Colaboradores** - Pessoas Físicas e Jurídicas
- **Contratos de Trabalho** - Contratos de prestação de serviços
- **Recebimentos** - Recebimentos de contratos
- **Comissões** - Pagamentos de comissões
- **Simulações Fiscais** - Cálculo automático de impostos
- **Tabelas de Impostos** - Alíquotas padrão por região

## Foco no Negócio
- Cálculos fiscais para regime de **Lucro Presumido**
- Benefícios fiscais da **Zona Franca de Manaus** (isenção PIS/COFINS)
- Gestão de colaboradores PF e PJ
- Simulações de carga tributária com todos os impostos (IRPJ, CSLL, PIS, COFINS, ISS)

## Cálculo Fiscal Implementado
- IRPJ: 15% sobre 32% do faturamento
- CSLL: 9% sobre 32% do faturamento
- Adicional IRPJ: 10% sobre excedente de R$ 60.000/trimestre
- PIS: 0,65% (isento com ZFM)
- COFINS: 3% (isento com ZFM)
- ISS: variável por município (padrão 5%)

## APIs REST Disponíveis
- `/api/auth/*` - Autenticação (register, login, refresh, me)
- `/api/colaboradores` - CRUD de colaboradores
- `/api/contratos` - CRUD de contratos
- `/api/recebimentos` - CRUD de recebimentos
- `/api/comissoes` - CRUD de comissões
- `/api/simulacoes` - Simulações com cálculo automático
- `/api/tabela-impostos` - CRUD de alíquotas

## Páginas Frontend
- `/login` - Página de login
- `/register` - Página de registro
- `/dashboard` - Dashboard principal
- `/colaboradores` - Gestão de colaboradores
- `/contratos` - Gestão de contratos
- `/simulacoes` - Interface de simulações fiscais

## Status do Projeto
✅ Projeto completo e funcional
✅ Todas as APIs implementadas
✅ Frontend com páginas principais
✅ Autenticação JWT funcional
✅ Cálculo fiscal implementado
✅ Build de produção OK

Para mais detalhes, consulte:
- `README.md` - Documentação geral
- `GETTING_STARTED.md` - Guia de instalação
- `API_GUIDE.md` - Exemplos de uso das APIs
- `PROJECT_SUMMARY.md` - Resumo completo do projeto
