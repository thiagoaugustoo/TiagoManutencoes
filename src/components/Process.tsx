import { useEffect, useRef, useState } from 'react';
import { Phone, Search, Wrench, CheckCircle } from 'lucide-react';

export default function Process() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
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

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % 4);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const steps = [
    {
      icon: Phone,
      title: 'Contato',
      description: 'Entre em contato conosco via WhatsApp ou telefone',
    },
    {
      icon: Search,
      title: 'Avaliação',
      description: 'Analisamos sua necessidade e fazemos um orçamento gratuito',
    },
    {
      icon: Wrench,
      title: 'Execução',
      description: 'Nossa equipe realiza o serviço com qualidade e eficiência',
    },
    {
      icon: CheckCircle,
      title: 'Entrega',
      description: 'Garantimos sua satisfação com trabalho impecável',
    },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Como <span className="text-orange-500">Trabalhamos</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Processo simples e eficiente para garantir a melhor experiência
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              <div className={`relative bg-white/10 backdrop-blur-sm rounded-xl p-6 h-full transform transition-all duration-500 ${
                activeStep === index ? 'scale-105 bg-orange-500/20 shadow-2xl' : 'hover:scale-105'
              }`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto transition-all duration-500 ${
                  activeStep === index ? 'bg-orange-500 scale-110' : 'bg-white/20'
                }`}>
                  <step.icon className={`${activeStep === index ? 'text-white' : 'text-orange-500'}`} size={32} />
                </div>

                <div className={`text-center transition-all duration-500 ${
                  activeStep === index ? 'text-orange-500' : 'text-white'
                } text-lg font-bold mb-2`}>
                  {String(index + 1).padStart(2, '0')}
                </div>

                <h3 className="text-xl font-bold text-white text-center mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-300 text-center text-sm">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/3 -right-4 z-20">
                  <svg className="w-8 h-8 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
