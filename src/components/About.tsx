import { useEffect, useRef, useState } from 'react';
import { Award, Shield, Users, Clock } from 'lucide-react';

export default function About() {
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

  const features = [
    { icon: Award, title: 'Experiência', description: 'Mais de 10 anos no mercado' },
    { icon: Shield, title: 'Confiança', description: 'Trabalho garantido e certificado' },
    { icon: Users, title: 'Equipe Qualificada', description: 'Profissionais especializados' },
    { icon: Clock, title: 'Pontualidade', description: 'Cumprimos prazos rigorosamente' },
  ];

  return (
    <section id="sobre" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Sobre a <span className="text-orange-500">TIAGO MANUTENÇÕES</span>
            </h2>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Somos uma empresa especializada em serviços gerais, oferecendo soluções completas para residências e empresas. Com uma equipe altamente qualificada e comprometida com a excelência, transformamos projetos em realidade.
            </p>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Nossa missão é proporcionar serviços de qualidade superior, com atendimento personalizado e preços justos. Cuidamos do seu patrimônio como se fosse nosso.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`transition-all duration-1000 delay-${index * 100}`}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  <feature.icon className="text-orange-500 mb-2" size={32} />
                  <h3 className="font-bold text-slate-900 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-orange-500 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <Award size={64} className="mx-auto mb-4" />
                  <h3 className="text-3xl font-bold mb-2">Qualidade Garantida</h3>
                  <p className="text-lg">Compromisso com a excelência em cada projeto</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-orange-500 text-white rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold">500+</div>
              <div className="text-sm">Projetos Concluídos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
