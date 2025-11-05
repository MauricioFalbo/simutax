#!/bin/bash

# 🎯 Quick Start Script - Simutax
# Para iniciar o projeto rapidamente após o setup

echo "🚀 Iniciando Simutax..."

# Verificar se o .env existe
if [ ! -f ".env" ]; then
    echo "❌ Arquivo .env não encontrado!"
    echo "Execute: ./setup.sh primeiro"
    exit 1
fi

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
fi

# Verificar se Prisma Client foi gerado
if [ ! -d "node_modules/.prisma" ]; then
    echo "🔧 Gerando Prisma Client..."
    npx prisma generate
fi

# Iniciar servidor de desenvolvimento
echo "🌐 Iniciando servidor em http://localhost:3000"
echo ""
echo "Para parar o servidor: Ctrl+C"
echo ""

npm run dev
