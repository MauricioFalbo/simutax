#!/bin/bash

# 🚀 Script de Setup Rápido - Simutax
# Execute: chmod +x setup.sh && ./setup.sh

echo "🚀 Iniciando setup do Simutax..."

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js não encontrado. Instale Node.js 18+ primeiro.${NC}"
    exit 1
fi

echo -e "${GREEN}✓${NC} Node.js $(node -v) detectado"

# Verificar PostgreSQL
if ! command -v psql &> /dev/null; then
    echo -e "${BLUE}⚠️  PostgreSQL não detectado no PATH${NC}"
    echo "Certifique-se de que o PostgreSQL está instalado e rodando."
    echo "Ou use Docker: docker run --name simutax-postgres -e POSTGRES_PASSWORD=senha123 -e POSTGRES_DB=simutax -p 5432:5432 -d postgres:14"
else
    echo -e "${GREEN}✓${NC} PostgreSQL detectado"
fi

# Verificar se está no diretório correto
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Execute este script no diretório raiz do projeto${NC}"
    exit 1
fi

# Verificar arquivo .env
if [ ! -f ".env" ]; then
    echo -e "${BLUE}📝 Criando arquivo .env...${NC}"
    cat > .env << 'EOF'
# Database
DATABASE_URL="postgresql://postgres:senha123@localhost:5432/simutax?schema=public"

# JWT
JWT_SECRET="simutax-secret-key-change-in-production-$(openssl rand -hex 32)"
JWT_REFRESH_SECRET="simutax-refresh-secret-key-change-in-production-$(openssl rand -hex 32)"
JWT_EXPIRES_IN="1h"
JWT_REFRESH_EXPIRES_IN="7d"

# Next Auth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="simutax-nextauth-secret-change-in-production-$(openssl rand -hex 32)"
EOF
    echo -e "${GREEN}✓${NC} Arquivo .env criado"
    echo -e "${BLUE}⚠️  Configure a DATABASE_URL no arquivo .env com suas credenciais${NC}"
else
    echo -e "${GREEN}✓${NC} Arquivo .env já existe"
fi

# Instalar dependências (se necessário)
if [ ! -d "node_modules" ]; then
    echo -e "${BLUE}📦 Instalando dependências...${NC}"
    npm install
    echo -e "${GREEN}✓${NC} Dependências instaladas"
else
    echo -e "${GREEN}✓${NC} Dependências já instaladas"
fi

# Gerar Prisma Client
echo -e "${BLUE}🔧 Gerando Prisma Client...${NC}"
npx prisma generate
echo -e "${GREEN}✓${NC} Prisma Client gerado"

# Perguntar se deseja executar migrations
echo ""
read -p "Deseja executar as migrations do banco de dados agora? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${BLUE}🗄️  Executando migrations...${NC}"
    npx prisma db push
    echo -e "${GREEN}✓${NC} Migrations executadas"
fi

# Build do projeto
echo -e "${BLUE}🏗️  Fazendo build do projeto...${NC}"
npm run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓${NC} Build concluído com sucesso"
else
    echo -e "${RED}❌ Erro no build${NC}"
    exit 1
fi

# Sucesso
echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✅ Setup concluído com sucesso!${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "Para iniciar o servidor de desenvolvimento:"
echo -e "${BLUE}npm run dev${NC}"
echo ""
echo -e "Acesse: ${BLUE}http://localhost:3000${NC}"
echo ""
echo -e "Documentação:"
echo -e "  📖 ${BLUE}README.md${NC} - Visão geral"
echo -e "  🚀 ${BLUE}GETTING_STARTED.md${NC} - Guia de início"
echo -e "  📚 ${BLUE}API_GUIDE.md${NC} - Exemplos de APIs"
echo -e "  📊 ${BLUE}PROJECT_SUMMARY.md${NC} - Resumo completo"
echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
