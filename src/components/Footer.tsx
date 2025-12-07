import { Github, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full mt-20 border-t border-white/10 bg-[#0B0E19]">
      <div className="max-w-6xl mx-auto px-10 py-14 grid grid-cols-1 md:grid-cols-4 gap-10 text-gray-300">
        
        {/* LOGO + TEXTO */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">EdSetup</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Compare peças, encontre o melhor desempenho e monte o setup ideal.
          </p>
        </div>

        {/* COLUNA 1 */}
        <div>
          <h3 className="text-white font-semibold mb-3">Produto</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition cursor-pointer">Comparador</li>
            <li className="hover:text-white transition cursor-pointer">Categorias</li>
            <li className="hover:text-white transition cursor-pointer">Benchmarks</li>
            <li className="hover:text-white transition cursor-pointer">Recomendações</li>
          </ul>
        </div>

        {/* COLUNA 2 */}
        <div>
          <h3 className="text-white font-semibold mb-3">Suporte</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition cursor-pointer">Contato</li>
            <li className="hover:text-white transition cursor-pointer">Perguntas Frequentes</li>
            <li className="hover:text-white transition cursor-pointer">Privacidade</li>
            <li className="hover:text-white transition cursor-pointer">Feedback</li>
          </ul>
        </div>

        {/* REDES SOCIAIS */}
        <div>
          <h3 className="text-white font-semibold mb-3">Siga-nos</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-white transition">
              <Github className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-white transition">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10 py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} EdSetup — Todos os direitos reservados.
      </div>
    </footer>
  );
}
