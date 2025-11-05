# Simutax - Simulador Fiscal Manaus

Sistema de simulação de cálculos fiscais focado na Zona Franca de Manaus, desenvolvido com Next.js 14, TypeScript, Prisma e PostgreSQL.

## 🚀 Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização
- **Prisma** - ORM para PostgreSQL
- **PostgreSQL** - Banco de dados
- **JWT** - Autenticação com tokens
- **bcryptjs** - Hash de senhas
- **React Query** - Gerenciamento de estado do servidor
- **Zustand** - Gerenciamento de estado local

## 📋 Funcionalidades

### Autenticação

- ✅ Registro de usuários com hash de senha (bcrypt)
- ✅ Login com validação de credenciais
- ✅ JWT com expiração de 1h
- ✅ Refresh token com validade de 7 dias
- ✅ Endpoint `/me` para dados do usuário autenticado

### Gestão

- ✅ CRUD de Colaboradores (PF/PJ)
- ✅ CRUD de Contratos de Trabalho
- ✅ CRUD de Recebimentos
- ✅ CRUD de Comissões
- ✅ Simulações Fiscais com cálculo automático

### Cálculo Fiscal (Lucro Presumido)

- **IRPJ**: 15% sobre 32% do faturamento
- **CSLL**: 9% sobre 32% do faturamento
- **Adicional IRPJ**: 10% sobre o excedente de R$ 60.000/trimestre
- **PIS**: 0,65% (isento com benefícios ZFM)
- **COFINS**: 3% (isento com benefícios ZFM)
- **ISS**: 5% padrão (ajustável por município)

### Benefícios Zona Franca de Manaus

- Isenção de PIS/COFINS quando aplicável
- Redução de ISS conforme cidade de execução
- Cálculo específico para incentivos ZFM

## 🛠️ Instalação

### Pré-requisitos

- Node.js 18+
- PostgreSQL 14+
- npm

### Instalação Rápida (Recomendado)

```bash
cd simutax
./setup.sh
```

O script `setup.sh` irá:

- ✅ Verificar pré-requisitos
- ✅ Criar arquivo .env
- ✅ Instalar dependências
- ✅ Gerar Prisma Client
- ✅ Executar migrations (opcional)
- ✅ Fazer build do projeto

### Instalação Manual

#### 1. Instale dependências

```bash
cd simutax
npm install
```

### 2. Configure o banco de dados

Crie um banco PostgreSQL e configure o arquivo `.env`:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/simutax?schema=public"

JWT_SECRET="seu-segredo-jwt-muito-forte"
JWT_REFRESH_SECRET="seu-segredo-refresh-muito-forte"
JWT_EXPIRES_IN="1h"
JWT_REFRESH_EXPIRES_IN="7d"
```

### 3. Execute as migrations do Prisma

```bash
npx prisma generate
npx prisma db push
```

### 4. Inicie o servidor de desenvolvimento

```bash
# Opção 1: Script rápido
./start.sh

# Opção 2: NPM
npm run dev
```

Acesse: http://localhost:3000

## 📁 Estrutura do Projeto

```
simutax/
├── app/
│   ├── api/
│   │   ├── auth/          # Endpoints de autenticação
│   │   ├── colaboradores/ # CRUD de colaboradores
│   │   ├── contratos/     # CRUD de contratos
│   │   └── simulacoes/    # Cálculo e simulações
│   ├── dashboard/         # Painel principal
│   ├── colaboradores/     # Gerenciamento de colaboradores
│   ├── contratos/         # Gerenciamento de contratos
│   ├── simulacoes/        # Interface de simulações
│   ├── login/             # Página de login
│   ├── register/          # Página de registro
│   ├── layout.tsx         # Layout raiz
│   ├── providers.tsx      # Providers (React Query)
│   └── globals.css        # Estilos globais
├── components/            # Componentes reutilizáveis
├── lib/
│   ├── prisma.ts          # Cliente Prisma
│   ├── jwt.ts             # Utilitários JWT
│   ├── auth-middleware.ts # Middleware de autenticação
│   └── calculo-fiscal.ts  # Lógica de cálculo de impostos
├── prisma/
│   └── schema.prisma      # Schema do banco
├── stores/
│   └── authStore.ts       # Store Zustand de autenticação
└── middleware.ts          # Middleware Next.js

```

## 🔐 API Endpoints

### Autenticação

- `POST /api/auth/register` - Criar usuário
- `POST /api/auth/login` - Fazer login
- `POST /api/auth/refresh` - Renovar token
- `GET /api/auth/me` - Dados do usuário (requer Bearer Token)

### Colaboradores

- `GET /api/colaboradores` - Listar colaboradores
- `POST /api/colaboradores` - Criar colaborador
- `GET /api/colaboradores/[id]` - Buscar por ID
- `PUT /api/colaboradores/[id]` - Atualizar
- `DELETE /api/colaboradores/[id]` - Deletar

### Contratos

- `GET /api/contratos` - Listar contratos
- `POST /api/contratos` - Criar contrato
- (+ endpoints de atualização/deleção)

### Simulações

- `GET /api/simulacoes` - Listar simulações
- `POST /api/simulacoes` - Criar simulação e calcular impostos

> **Nota**: Todos os endpoints exceto `/api/auth` requerem autenticação via `Authorization: Bearer <token>`

## 🗄️ Modelos do Banco de Dados

- **User** - Usuários do sistema
- **Colaborador** - Colaboradores (PF/PJ)
- **ContratoTrabalho** - Contratos de trabalho
- **Recebimento** - Recebimentos de contratos
- **PagamentoComissao** - Comissões pagas
- **SimulacaoFiscal** - Simulações realizadas
- **ResultadoSimulacao** - Resultados dos cálculos
- **TabelaImposto** - Alíquotas padrão

## 🧪 Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento
npm run build    # Build de produção
npm run start    # Iniciar produção
npm run lint     # Executar linter
```

## 📝 Exemplo de Uso

### 1. Registrar usuário

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "email": "joao@email.com",
    "senha": "senha123"
  }'
```

### 2. Fazer login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@email.com",
    "senha": "senha123"
  }'
```

### 3. Criar colaborador

```bash
curl -X POST http://localhost:3000/api/colaboradores \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "tipo": "PJ",
    "cpfCnpj": "12345678000199",
    "nomeRazaoSocial": "Empresa XYZ Ltda",
    "cidadeResidencia": "Manaus",
    "uf": "AM",
    "regimeTributario": "LUCRO_PRESUMIDO",
    "incentivosZFM": true
  }'
```

### 4. Criar simulação

```bash
curl -X POST http://localhost:3000/api/simulacoes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "colaboradorId": "uuid-do-colaborador",
    "contratoId": "uuid-do-contrato",
    "faturamento": 100000,
    "aliquotaISS": 5,
    "periodoReferencia": "1º Trimestre 2025"
  }'
```

## 🌎 Contexto Regional

Este sistema foi desenvolvido especificamente para atender demandas da **Zona Franca de Manaus**, considerando:

- Benefícios fiscais da ZFM (isenção de PIS/COFINS)
- Regime tributário Lucro Presumido
- Cálculo de ISS variável por município
- Adicional de IRPJ sobre lucro presumido
- Presunção de lucro de 32% para serviços

## 📄 Licença

MIT

## 👨‍💻 Desenvolvimento

Desenvolvido para simulação de cálculos fiscais no contexto brasileiro, com foco em Manaus/AM.

---

**Importante**: Este é um sistema de simulação. Para uso em produção, consulte um contador ou especialista tributário.
