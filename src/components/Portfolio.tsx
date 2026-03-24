import { useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase';

interface PortfolioCard {
  id: string;
  title: string;
  category: string;
  image_url: string;
  description: string;
}

export default function Portfolio() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [projects, setProjects] = useState<PortfolioCard[]>([]);
  const [loading, setLoading] = useState(true);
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
    const fetchProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('portfolio_cards')
          .select('*')
          .order('created_at', { ascending: true });

        if (error) throw error;
        setProjects(data || []);
      } catch (error) {
        console.error('Error fetching portfolio cards:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="portfólio" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Nosso <span className="text-orange-500">Portfólio</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Confira alguns dos nossos trabalhos realizados com excelência
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full text-center text-gray-500">Carregando portfólio...</div>
          ) : (
            projects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => setSelectedIndex(index)}
                className={`group relative overflow-hidden rounded-xl shadow-lg cursor-pointer transform transition-all duration-700 hover:scale-105 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />

                <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center p-6">
                  <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="text-sm font-semibold text-orange-500 mb-2">{project.category}</div>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-300">{project.description}</p>
                  </div>
                </div>

                <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {project.category}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {selectedIndex !== null && projects[selectedIndex] && (() => {
        const project = projects[selectedIndex];
        return (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setSelectedIndex(null)}
          >
            <div
              className="max-w-2xl w-full bg-white rounded-xl p-6 transform scale-95 animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 bg-gray-200 text-gray-700 rounded-full p-2 hover:bg-gray-300 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <img
                src={project.image_url}
                alt={project.title}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <div className="text-center space-y-3">
                <div className="text-sm font-semibold text-orange-500 uppercase tracking-wide">
                  {project.category}
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {project.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{project.description}</p>
              </div>
            </div>
          </div>
        );
      })()}

      <style>{`
        @keyframes scale-in {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </section>
  );
}
