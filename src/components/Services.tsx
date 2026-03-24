import { useEffect, useRef, useState } from 'react';
import { Zap, Droplet, Hammer, Paintbrush, Package, Wrench, Home } from 'lucide-react';

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Zap,
      title: 'Elétrica',
      description: 'Instalações elétricas, manutenção preventiva, troca de fiação e quadros de distribuição.',
    },
    {
      icon: Droplet,
      title: 'Hidráulica',
      description: 'Reparos em vazamentos, instalação de torneiras, chuveiros e sistemas hidráulicos completos.',
    },
    {
      icon: Hammer,
      title: 'Marcenaria',
      description: 'Reparos em madeira, instalação de portas, janelas e pequenas obras.',
    },
    {
      icon: Paintbrush,
      title: 'Pintura',
      description: 'Pintura residencial e comercial, textura e diversos acabamentos.',
    },
    {
      icon: Package,
      title: 'Montagem de Móveis',
      description: 'Montagem profissional de móveis de todas as marcas e estilos.',
    },
    {
      icon: Wrench,
      title: 'Pequenos Reparos',
      description: 'Reparos gerais, fixação de objetos, ajustes e manutenções diversas.',
    },
    {
      icon: Home,
      title: 'Pequenas Obras',
      description: 'Construção de decks para piscina, reformas, ampliações e projetos personalizados.',
    },
  ];

  return (
    <section id="serviços" ref={sectionRef} className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Nossos <span className="text-orange-500">Serviços</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Oferecemos soluções completas para atender todas as suas necessidades
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-orange-500 rounded-full blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-blue-900 to-blue-700 text-white w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <service.icon size={32} />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-orange-500 transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              <div className="mt-6 flex items-center text-orange-500 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Saiba mais</span>
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
