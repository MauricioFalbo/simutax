"use client";

import { useAuthStore } from "@/stores/authStore";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Bem-vindo, {user?.nome}!
        </h2>
        <p className="text-gray-600">
          Sistema de Simulação Fiscal - Zona Franca de Manaus
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Colaboradores</p>
              <p className="text-3xl font-bold text-gray-800">0</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Contratos Ativos</p>
              <p className="text-3xl font-bold text-gray-800">0</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Simulações</p>
              <p className="text-3xl font-bold text-gray-800">0</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <svg
                className="w-8 h-8 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Ações Rápidas
          </h3>
          <div className="space-y-3">
            <a
              href="/colaboradores"
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <p className="font-medium text-gray-800">Novo Colaborador</p>
              <p className="text-sm text-gray-600">Cadastrar PF ou PJ</p>
            </a>
            <a
              href="/contratos"
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <p className="font-medium text-gray-800">Novo Contrato</p>
              <p className="text-sm text-gray-600">
                Criar contrato de trabalho
              </p>
            </a>
            <a
              href="/simulacoes"
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <p className="font-medium text-gray-800">Nova Simulação</p>
              <p className="text-sm text-gray-600">Calcular impostos</p>
            </a>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Informações do Sistema
          </h3>
          <div className="space-y-3">
            <div className="flex items-center p-3 bg-blue-50 rounded-lg">
              <div className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  Zona Franca de Manaus
                </p>
                <p className="text-xs text-gray-600">
                  Benefícios fiscais aplicáveis
                </p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-green-50 rounded-lg">
              <div className="flex-shrink-0 w-2 h-2 bg-green-600 rounded-full mr-3"></div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  Lucro Presumido
                </p>
                <p className="text-xs text-gray-600">
                  Regime tributário padrão
                </p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-purple-50 rounded-lg">
              <div className="flex-shrink-0 w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  Cálculo Automático
                </p>
                <p className="text-xs text-gray-600">
                  IRPJ, CSLL, PIS, COFINS, ISS
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
