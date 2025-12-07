import { Cpu, Gauge, Sparkles } from "lucide-react";

export default function Features() {
  return (
    <section className="w-full py-24 bg-[#0D111F] px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
          Tudo que você precisa para montar seu setup ideal
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Card 1 */}
          <div className="bg-[#111526] p-8 rounded-2xl border border-transparent hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1">
            <Cpu className="w-10 h-10 text-blue-400 mb-5" />
            <h3 className="text-xl font-semibold text-white mb-3">Comparação Instantânea</h3>
            <p className="text-gray-400 leading-relaxed">
              Compare peças lado a lado e descubra qual entrega o melhor custo-benefício.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#111526] p-8 rounded-2xl border border-transparent hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1">
            <Gauge className="w-10 h-10 text-blue-400 mb-5" />
            <h3 className="text-xl font-semibold text-white mb-3">Avaliação de Desempenho</h3>
            <p className="text-gray-400 leading-relaxed">
              Veja benchmarks reais e estime o desempenho antes de montar seu setup.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#111526] p-8 rounded-2xl border border-transparent hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1">
            <Sparkles className="w-10 h-10 text-blue-400 mb-5" />
            <h3 className="text-xl font-semibold text-white mb-3">Sugestões Inteligentes</h3>
            <p className="text-gray-400 leading-relaxed">
              Receba recomendações automáticas baseadas no seu perfil e orçamento.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
