# 📚 Guia Completo de APIs - Simutax

## 🔐 Autenticação

Todas as rotas (exceto `/api/auth/*`) requerem o header:

```
Authorization: Bearer {seu_token_jwt}
```

---

## 1️⃣ Autenticação

### POST /api/auth/register

Criar novo usuário

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "email": "joao@email.com",
    "senha": "senha123"
  }'
```

**Resposta:**

```json
{
  "user": {
    "id": "uuid",
    "nome": "João Silva",
    "email": "joao@email.com",
    "createdAt": "2025-11-04T..."
  },
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

### POST /api/auth/login

Fazer login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@email.com",
    "senha": "senha123"
  }'
```

### POST /api/auth/refresh

Renovar token

```bash
curl -X POST http://localhost:3000/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "eyJhbGc..."
  }'
```

### GET /api/auth/me

Obter dados do usuário autenticado

```bash
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer {token}"
```

---

## 2️⃣ Colaboradores

### GET /api/colaboradores

Listar todos os colaboradores

```bash
curl http://localhost:3000/api/colaboradores \
  -H "Authorization: Bearer {token}"

# Com filtros:
curl "http://localhost:3000/api/colaboradores?tipo=PJ&regimeTributario=LUCRO_PRESUMIDO" \
  -H "Authorization: Bearer {token}"
```

### POST /api/colaboradores

Criar colaborador

```bash
# Pessoa Jurídica com benefícios ZFM
curl -X POST http://localhost:3000/api/colaboradores \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "tipo": "PJ",
    "cpfCnpj": "12345678000199",
    "nomeRazaoSocial": "Tech Solutions Ltda",
    "cidadeResidencia": "Manaus",
    "uf": "AM",
    "regimeTributario": "LUCRO_PRESUMIDO",
    "incentivosZFM": true,
    "vincularUsuario": true
  }'

# Pessoa Física
curl -X POST http://localhost:3000/api/colaboradores \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "tipo": "PF",
    "cpfCnpj": "12345678900",
    "nomeRazaoSocial": "Maria Santos",
    "cidadeResidencia": "São Paulo",
    "uf": "SP",
    "regimeTributario": "SIMPLES",
    "incentivosZFM": false
  }'
```

### GET /api/colaboradores/{id}

Buscar colaborador específico

```bash
curl http://localhost:3000/api/colaboradores/{id} \
  -H "Authorization: Bearer {token}"
```

### PUT /api/colaboradores/{id}

Atualizar colaborador

```bash
curl -X PUT http://localhost:3000/api/colaboradores/{id} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "tipo": "PJ",
    "cpfCnpj": "12345678000199",
    "nomeRazaoSocial": "Tech Solutions Ltda ME",
    "cidadeResidencia": "Manaus",
    "uf": "AM",
    "regimeTributario": "LUCRO_PRESUMIDO",
    "incentivosZFM": true
  }'
```

### DELETE /api/colaboradores/{id}

Deletar colaborador

```bash
curl -X DELETE http://localhost:3000/api/colaboradores/{id} \
  -H "Authorization: Bearer {token}"
```

---

## 3️⃣ Contratos

### GET /api/contratos

Listar contratos

```bash
# Todos os contratos
curl http://localhost:3000/api/contratos \
  -H "Authorization: Bearer {token}"

# Por colaborador
curl "http://localhost:3000/api/contratos?colaboradorId={id}" \
  -H "Authorization: Bearer {token}"

# Apenas ativos
curl "http://localhost:3000/api/contratos?ativo=true" \
  -H "Authorization: Bearer {token}"
```

### POST /api/contratos

Criar contrato

```bash
curl -X POST http://localhost:3000/api/contratos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "colaboradorId": "{id}",
    "tipoContrato": "Prestação de Serviços",
    "descricaoServico": "Desenvolvimento de Software",
    "aliquotaISS": 5,
    "cidadeExecucao": "Manaus",
    "ativo": true
  }'
```

### GET /api/contratos/{id}

Buscar contrato específico

```bash
curl http://localhost:3000/api/contratos/{id} \
  -H "Authorization: Bearer {token}"
```

### PUT /api/contratos/{id}

Atualizar contrato

```bash
curl -X PUT http://localhost:3000/api/contratos/{id} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "tipoContrato": "Consultoria",
    "descricaoServico": "Consultoria em TI",
    "aliquotaISS": 3,
    "cidadeExecucao": "Manaus",
    "ativo": true
  }'
```

### DELETE /api/contratos/{id}

Deletar contrato

```bash
curl -X DELETE http://localhost:3000/api/contratos/{id} \
  -H "Authorization: Bearer {token}"
```

---

## 4️⃣ Simulações Fiscais

### GET /api/simulacoes

Listar simulações

```bash
# Todas
curl http://localhost:3000/api/simulacoes \
  -H "Authorization: Bearer {token}"

# Por colaborador
curl "http://localhost:3000/api/simulacoes?colaboradorId={id}" \
  -H "Authorization: Bearer {token}"

# Por contrato
curl "http://localhost:3000/api/simulacoes?contratoId={id}" \
  -H "Authorization: Bearer {token}"
```

### POST /api/simulacoes

Criar simulação e calcular impostos

```bash
# Simulação básica
curl -X POST http://localhost:3000/api/simulacoes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "colaboradorId": "{id}",
    "contratoId": "{id}",
    "faturamento": 100000,
    "periodoReferencia": "1º Trimestre 2025"
  }'

# Simulação com parâmetros customizados
curl -X POST http://localhost:3000/api/simulacoes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "colaboradorId": "{id}",
    "contratoId": "{id}",
    "faturamento": 250000,
    "aliquotaISS": 3,
    "presuncaoLucroIR": 32,
    "presuncaoLucroCSLL": 32,
    "periodoReferencia": "2º Trimestre 2025"
  }'
```

**Resposta exemplo:**

```json
{
  "simulacao": {
    "id": "uuid",
    "colaboradorId": "uuid",
    "contratoId": "uuid",
    "faturamento": "100000",
    "aliquotaISS": "5",
    "presuncaoLucroIR": "32",
    "presuncaoLucroCSLL": "32",
    "periodoReferencia": "1º Trimestre 2025",
    "criadoEm": "2025-11-04T...",
    "resultadoSimulacao": {
      "id": "uuid",
      "simulacaoId": "uuid",
      "aliquotaIRPJ": "15",
      "aliquotaCSLL": "9",
      "aliquotaPIS": "0",
      "aliquotaCOFINS": "0",
      "aliquotaISS": "5",
      "valorIRPJ": "4800",
      "valorCSLL": "2880",
      "valorAdicionalIRPJ": "0",
      "valorPIS": "0",
      "valorCOFINS": "0",
      "valorISS": "5000",
      "totalImpostosDevidos": "12680",
      "receitaLiquida": "87320",
      "percentualTributacao": "12.68",
      "valorLiquidoCreditar": "87320",
      "valorTotalAPagar": "12680",
      "prazoPagamento90Dias": "89066.40",
      "prazoPagamento30Dias": "87756.60"
    }
  }
}
```

---

## 5️⃣ Recebimentos

### GET /api/recebimentos

Listar recebimentos

```bash
curl http://localhost:3000/api/recebimentos \
  -H "Authorization: Bearer {token}"

# Filtros
curl "http://localhost:3000/api/recebimentos?colaboradorId={id}&contratoId={id}" \
  -H "Authorization: Bearer {token}"
```

### POST /api/recebimentos

Criar recebimento

```bash
curl -X POST http://localhost:3000/api/recebimentos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "contratoId": "{id}",
    "colaboradorId": "{id}",
    "numeroNotaFiscal": "NF-12345",
    "dataRecebimento": "2025-11-04",
    "valorBruto": 100000,
    "valorLiquido": 87320,
    "valorRetido": 12680,
    "valorComissao": 5000
  }'
```

---

## 6️⃣ Comissões

### GET /api/comissoes

Listar comissões

```bash
curl http://localhost:3000/api/comissoes \
  -H "Authorization: Bearer {token}"

# Por recebimento
curl "http://localhost:3000/api/comissoes?recebimentoId={id}" \
  -H "Authorization: Bearer {token}"

# Por vendedor
curl "http://localhost:3000/api/comissoes?vendedor=João" \
  -H "Authorization: Bearer {token}"
```

### POST /api/comissoes

Criar comissão

```bash
curl -X POST http://localhost:3000/api/comissoes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "recebimentoId": "{id}",
    "vendedor": "João Silva",
    "percentualComissao": 5,
    "valorComissao": 5000,
    "dataPagamento": "2025-11-04"
  }'
```

---

## 7️⃣ Tabela de Impostos

### GET /api/tabela-impostos

Listar alíquotas cadastradas

```bash
curl http://localhost:3000/api/tabela-impostos \
  -H "Authorization: Bearer {token}"

# Filtros
curl "http://localhost:3000/api/tabela-impostos?tipoImposto=IRPJ&aplicacaoRegional=MANAUS" \
  -H "Authorization: Bearer {token}"
```

### POST /api/tabela-impostos

Cadastrar alíquota

```bash
curl -X POST http://localhost:3000/api/tabela-impostos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "tipoImposto": "ISS",
    "aliquotaPadrao": 2,
    "aplicacaoRegional": "MANAUS",
    "vigencia": "2025"
  }'
```

---

## 📊 Exemplos de Cálculos

### Exemplo 1: Faturamento R$ 50.000 (sem adicional IRPJ)

```json
{
  "faturamento": 50000,
  "colaborador": { "incentivosZFM": true },
  "resultado": {
    "valorIRPJ": 2400, // 15% de 32% de 50k
    "valorCSLL": 1440, // 9% de 32% de 50k
    "valorAdicionalIRPJ": 0, // Base < 60k
    "valorPIS": 0, // Isento ZFM
    "valorCOFINS": 0, // Isento ZFM
    "valorISS": 2500, // 5% de 50k
    "totalImpostos": 6340,
    "percentualTributacao": 12.68
  }
}
```

### Exemplo 2: Faturamento R$ 250.000 (com adicional IRPJ)

```json
{
  "faturamento": 250000,
  "colaborador": { "incentivosZFM": true },
  "resultado": {
    "valorIRPJ": 12000, // 15% de 32% de 250k
    "valorCSLL": 7200, // 9% de 32% de 250k
    "valorAdicionalIRPJ": 2000, // 10% de (80k - 60k)
    "valorPIS": 0,
    "valorCOFINS": 0,
    "valorISS": 12500,
    "totalImpostos": 33700,
    "percentualTributacao": 13.48
  }
}
```

### Exemplo 3: Sem benefícios ZFM

```json
{
  "faturamento": 100000,
  "colaborador": { "incentivosZFM": false },
  "resultado": {
    "valorIRPJ": 4800,
    "valorCSLL": 2880,
    "valorAdicionalIRPJ": 0,
    "valorPIS": 650, // 0.65%
    "valorCOFINS": 3000, // 3%
    "valorISS": 5000,
    "totalImpostos": 16330,
    "percentualTributacao": 16.33
  }
}
```

---

## 🔒 Tratamento de Erros

### 401 Unauthorized

```json
{
  "error": "Token não fornecido"
}
```

### 400 Bad Request

```json
{
  "error": "Campos obrigatórios faltando"
}
```

### 404 Not Found

```json
{
  "error": "Colaborador não encontrado"
}
```

### 500 Internal Server Error

```json
{
  "error": "Erro ao processar requisição"
}
```

---

## 🧪 Script de Teste Completo

```bash
#!/bin/bash

BASE_URL="http://localhost:3000"

# 1. Registrar
REGISTER_RESPONSE=$(curl -s -X POST $BASE_URL/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nome":"Test User","email":"test@test.com","senha":"senha123"}')

TOKEN=$(echo $REGISTER_RESPONSE | jq -r '.accessToken')

# 2. Criar Colaborador
COL_RESPONSE=$(curl -s -X POST $BASE_URL/api/colaboradores \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "tipo":"PJ",
    "cpfCnpj":"12345678000199",
    "nomeRazaoSocial":"Test Company",
    "cidadeResidencia":"Manaus",
    "uf":"AM",
    "regimeTributario":"LUCRO_PRESUMIDO",
    "incentivosZFM":true
  }')

COL_ID=$(echo $COL_RESPONSE | jq -r '.colaborador.id')

# 3. Criar Contrato
CONT_RESPONSE=$(curl -s -X POST $BASE_URL/api/contratos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{
    \"colaboradorId\":\"$COL_ID\",
    \"tipoContrato\":\"Serviços\",
    \"descricaoServico\":\"Dev\",
    \"aliquotaISS\":5,
    \"cidadeExecucao\":\"Manaus\"
  }")

CONT_ID=$(echo $CONT_RESPONSE | jq -r '.contrato.id')

# 4. Criar Simulação
curl -s -X POST $BASE_URL/api/simulacoes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{
    \"colaboradorId\":\"$COL_ID\",
    \"contratoId\":\"$CONT_ID\",
    \"faturamento\":100000,
    \"periodoReferencia\":\"Q1 2025\"
  }" | jq .

echo "✓ Teste completo!"
```

---

**Pronto para uso!** 🚀
