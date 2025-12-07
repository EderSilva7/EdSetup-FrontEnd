export default function CTA() {
  return (
    <section className="w-full py-32 px-10 flex flex-col items-center text-center">
      <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow mb-6">
        Pronto para montar o setup perfeito?
      </h2>

      <p className="text-gray-300 max-w-2xl mb-10 text-lg">
        Compare peças, veja desempenho real, descubra o melhor custo-benefício  
        e salve sua configuração ideal — tudo em um só lugar.
      </p>

      <button
        className="
          px-10 py-4 text-lg font-semibold rounded-2xl
          bg-blue-600 hover:bg-blue-700
          transition-all duration-300
          shadow-[0_0_25px_rgba(0,102,255,0.5)]
          hover:shadow-[0_0_35px_rgba(0,102,255,0.65)]
        "
      >
        Começar Agora
      </button>
    </section>
  );
}
