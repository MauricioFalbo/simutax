"use client";

export default function SimulacoesPage() {
  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">
              Simulações Fiscais
            </h2>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
              Nova Simulação
            </button>
          </div>
        </div>
        <div className="p-6">
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">
              Cálculo Fiscal - Lucro Presumido
            </h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• IRPJ: 15% sobre 32% do faturamento</li>
              <li>• CSLL: 9% sobre 32% do faturamento</li>
              <li>
                • Adicional IRPJ: 10% sobre excedente de R$ 60.000/trimestre
              </li>
              <li>• PIS: 0,65% (isento com benefícios ZFM)</li>
              <li>• COFINS: 3% (isento com benefícios ZFM)</li>
              <li>• ISS: 5% (variável conforme município)</li>
            </ul>
          </div>
          <p className="text-gray-600 text-center py-8">
            Nenhuma simulação realizada ainda.
          </p>
        </div>
      </div>
    </div>
  );
}
