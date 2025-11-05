"use client";

export default function ColaboradoresPage() {
  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Colaboradores</h2>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
              Novo Colaborador
            </button>
          </div>
        </div>
        <div className="p-6">
          <p className="text-gray-600 text-center py-8">
            Nenhum colaborador cadastrado ainda.
          </p>
        </div>
      </div>
    </div>
  );
}
