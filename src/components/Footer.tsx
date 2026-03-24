import { Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src="/WhatsApp_Image_2026-03-22_at_17.05.39.jpeg" alt="TIAGO MANUTENÇÕES" className="h-10 w-auto" />
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Soluções completas em serviços gerais para sua casa ou empresa. Qualidade, confiança e profissionalismo em cada projeto.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-white/10 p-3 rounded-full hover:bg-orange-500 transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com/manutencoess_tiago"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-orange-500 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-white/10 p-3 rounded-full hover:bg-orange-500 transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Serviços</h3>
            <ul className="space-y-2">
              {['Elétrica', 'Hidráulica', 'Marcenaria', 'Pintura', 'Montagem de Móveis', 'Pequenas Obras'].map((service) => (
                <li key={service}>
                  <a href="#serviços" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {['Sobre', 'Portfólio', 'Depoimentos', 'Contato'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-orange-500 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-400">
            {currentYear} TIAGO MANUTENÇÕES. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
