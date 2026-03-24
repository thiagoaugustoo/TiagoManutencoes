import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '5548998387246';
  const message = 'Olá, gostaria de solicitar um orçamento!';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white rounded-full p-4 shadow-lg hover:bg-green-600 transition-all duration-300 z-50 animate-pulse hover:animate-none hover:scale-110 group"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle size={32} className="group-hover:rotate-12 transition-transform duration-300" />
    </a>
  );
}
