export default function Comparison() {
  return (
    <section className="w-full py-24 px-10">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
          Compare Peças Facilmente
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-14">
          Escolha duas peças e veja qual oferece o melhor desempenho, custo-benefício
          e compatibilidade para o seu setup.
        </p>

        {/* Card principal */}
        <div className="bg-[#111526] p-10 rounded-2xl shadow-lg border border-blue-500/20">
          
          {/* Inputs de comparação */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            
            {/* Coluna 1 */}
            <div className="flex flex-col text-left">
              <label className="text-gray-300 mb-2 text-sm font-medium">Peça 1</label>
              <input
                type="text"
                placeholder="Ex: RTX 3060"
                className="px-4 py-3 rounded-xl bg-[#1A1F33] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Coluna 2 */}
            <div className="flex flex-col text-left">
              <label className="text-gray-300 mb-2 text-sm font-medium">Peça 2</label>
              <input
                type="text"
                placeholder="Ex: RX 6700 XT"
                className="px-4 py-3 rounded-xl bg-[#1A1F33] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Botão */}
          <button
            className="px-8 py-3 bg-blue-600 rounded-xl text-white font-medium text-lg hover:bg-blue-700 transition-all"
          >
            Comparar Agora
          </button>

          {/* Texto informativo */}
          <p className="text-gray-400 text-sm mt-8">
            Em breve: gráfico de desempenho, notas, benchmarks e muito mais!
          </p>
        </div>
      </div>
    </section>
  );
}
