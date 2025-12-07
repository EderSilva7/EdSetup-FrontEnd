export default function Testimonials() {
  return (
    <section className="w-full py-24 px-10 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
        O que os usuários dizem
      </h2>

      <p className="text-gray-400 max-w-2xl mx-auto mb-14">
        Feedback real de pessoas que usam nossa plataforma para montar setups mais eficientes.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        
        {/* Card 1 */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg text-left">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
              A
            </div>
            <div>
              <h3 className="font-semibold text-white">Ana Rodrigues</h3>
              <p className="text-gray-400 text-sm">Gamer Casual</p>
            </div>
          </div>

          <p className="text-gray-300 italic">
            “Melhor plataforma para comparar peças! Encontrei a GPU ideal rapidinho.”
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg text-left">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
              M
            </div>
            <div>
              <h3 className="font-semibold text-white">Marcos Silva</h3>
              <p className="text-gray-400 text-sm">Editor de Vídeo</p>
            </div>
          </div>

          <p className="text-gray-300 italic">
            “Achei meu setup perfeito gastando menos. Recomendo demais!”
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg text-left">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
              J
            </div>
            <div>
              <h3 className="font-semibold text-white">João Ferreira</h3>
              <p className="text-gray-400 text-sm">Streamer</p>
            </div>
          </div>

          <p className="text-gray-300 italic">
            “Simples, rápido e intuitivo. Montei 3 setups em minutos.”
          </p>
        </div>

      </div>
    </section>
  );
}
