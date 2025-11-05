# 🚀 Guia de Inicialização - Simutax

## ✅ Status do Projeto

**Projeto criado com sucesso!** ✓

### O que foi implementado:

- ✅ Next.js 14 com TypeScript e App Router
- ✅ TailwindCSS v3 configurado
- ✅ Prisma ORM com schema completo
- ✅ Autenticação JWT completa (register, login, refresh, me)
- ✅ APIs REST para:
  - Colaboradores (CRUD)
  - Contratos (CRUD)
  - Simulações com cálculo fiscal automático
- ✅ Páginas frontend:
  - Login e Registro
  - Dashboard
  - Colaboradores
  - Contratos
  - Simulações
- ✅ React Query para gerenciamento de servidor
- ✅ Zustand para estado local (autenticação)
- ✅ Middleware de proteção de rotas
- ✅ Cálculo fiscal para Lucro Presumido com benefícios ZFM

## 📦 Próximos Passos

### 1. Configure o Banco de Dados PostgreSQL

```bash
# Opção A: Instalar PostgreSQL localmente
# Ubuntu/Debian:
sudo apt install postgresql postgresql-contrib

# Ou use Docker:
docker run --name simutax-postgres -e POSTGRES_PASSWORD=senha123 -e POSTGRES_DB=simutax -p 5432:5432 -d postgres:14
```

### 2. Atualize o arquivo .env

Edite `/home/mfalbo/Projetos/simutax/.env`:

```env
DATABASE_URL="postgresql://seu_usuario:sua_senha@localhost:5432/simutax?schema=public"
```

### 3. Execute as Migrations do Prisma

```bash
cd /home/mfalbo/Projetos/simutax
npx prisma db push
```

### 4. (Opcional) Visualize o banco de dados

```bash
npx prisma studio
```

Abre interface visual em: http://localhost:5555

### 5. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Acesse: **http://localhost:3000**

## 🧪 Testando o Sistema

### 1. Registro de Usuário

1. Acesse http://localhost:3000
2. Clique em "Cadastre-se"
3. Preencha: nome, email, senha
4. Faça login

### 2. Criar Colaborador

```bash
curl -X POST http://localhost:3000/api/colaboradores \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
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

### 3. Criar Contrato

```bash
curl -X POST http://localhost:3000/api/contratos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "colaboradorId": "id-do-colaborador",
    "tipoContrato": "Prestação de Serviços",
    "descricaoServico": "Consultoria em TI",
    "aliquotaISS": 5,
    "cidadeExecucao": "Manaus"
  }'
```

### 4. Criar Simulação Fiscal

```bash
curl -X POST http://localhost:3000/api/simulacoes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "colaboradorId": "id-do-colaborador",
    "contratoId": "id-do-contrato",
    "faturamento": 100000,
    "periodoReferencia": "1º Trimestre 2025"
  }'
```

## 📊 Exemplo de Resultado de Simulação

Para um faturamento de **R$ 100.000,00** (Lucro Presumido com benefícios ZFM):

```json
{
  "aliquotaIRPJ": 15,
  "aliquotaCSLL": 9,
  "aliquotaPIS": 0, // Isento ZFM
  "aliquotaCOFINS": 0, // Isento ZFM
  "aliquotaISS": 5,
  "valorIRPJ": 4800, // 15% sobre 32% de 100k
  "valorCSLL": 2880, // 9% sobre 32% de 100k
  "valorAdicionalIRPJ": 0,
  "valorPIS": 0,
  "valorCOFINS": 0,
  "valorISS": 5000, // 5% de 100k
  "totalImpostosDevidos": 12680,
  "receitaLiquida": 87320,
  "percentualTributacao": 12.68
}
```

## 🛠️ Estrutura de Arquivos Principais

```
simutax/
├── app/
│   ├── api/
│   │   ├── auth/           # JWT: register, login, refresh, me
│   │   ├── colaboradores/  # CRUD de colaboradores
│   │   ├── contratos/      # CRUD de contratos
│   │   └── simulacoes/     # Simulações + cálculo
│   ├── dashboard/          # Dashboard principal
│   ├── login/              # Página de login
│   └── register/           # Página de registro
├── lib/
│   ├── prisma.ts           # Cliente Prisma
│   ├── jwt.ts              # Funções JWT
│   ├── auth-middleware.ts  # Middleware de auth
│   └── calculo-fiscal.ts   # Lógica de cálculo
├── stores/
│   └── authStore.ts        # Zustand auth store
├── prisma/
│   └── schema.prisma       # Schema do banco
└── .env                    # Configurações
```

## 📝 Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Iniciar produção
npm run start

# Prisma Studio (UI do banco)
npx prisma studio

# Recriar banco
npx prisma db push --force-reset

# Gerar Prisma Client
npx prisma generate
```

## ⚠️ Notas Importantes

1. **Segurança**: Troque os secrets do JWT no `.env` em produção
2. **Banco de Dados**: Configure corretamente a `DATABASE_URL`
3. **Tokens**: Tokens JWT expiram em 1h (configurável)
4. **Refresh**: Refresh tokens duram 7 dias
5. **Benefícios ZFM**: Ativados por colaborador (campo `incentivosZFM`)

## 🐛 Problemas Comuns

### Erro de conexão com banco:

```bash
# Verifique se PostgreSQL está rodando:
sudo systemctl status postgresql

# Ou se usando Docker:
docker ps
```

### Erro no Prisma:

```bash
# Regenere o client:
npx prisma generate
```

### Erro de porta já em uso:

```bash
# Mude a porta no package.json ou mate o processo:
lsof -ti:3000 | xargs kill -9
```

## 📚 Documentação Adicional

- [Next.js 14 Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [React Query Docs](https://tanstack.com/query/latest)

## 🎯 Próximas Melhorias Sugeridas

- [ ] Implementar paginação nas listagens
- [ ] Adicionar filtros avançados
- [ ] Criar gráficos de dashboard
- [ ] Exportar simulações para PDF
- [ ] Implementar histórico de simulações
- [ ] Adicionar testes unitários
- [ ] Implementar testes E2E
- [ ] Criar seeds para dados de exemplo
- [ ] Adicionar validação com Zod
- [ ] Implementar rate limiting nas APIs

---

**Projeto pronto para uso!** 🎉

Para iniciar: `cd /home/mfalbo/Projetos/simutax && npm run dev`
