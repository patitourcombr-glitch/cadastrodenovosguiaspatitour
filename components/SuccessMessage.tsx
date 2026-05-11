import React from 'react';
import { CheckCircle, ArrowLeft } from 'lucide-react';

interface SuccessMessageProps {
  onReset: () => void;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({ onReset }) => {
  return (
    <div className="max-w-2xl mx-auto mt-8 p-8 bg-white rounded-xl shadow-lg text-center animate-fade-in">
      <div className="flex justify-center mb-6">
        <CheckCircle size={80} className="text-[#134a22]" />
      </div>
      
      <h2 className="text-3xl font-bold text-[#134a22] mb-4">
        Cadastro Enviado!
      </h2>
      
      <p className="text-gray-600 text-lg mb-8 leading-relaxed">
        Seu cadastro foi enviado com sucesso. Muito obrigado pelo interesse!
        <br />
        <span className="font-semibold">Entraremos em contato</span> caso haja disponibilidade e interesse no seu perfil para participar do nosso processo seletivo.
      </p>

      <button
        onClick={onReset}
        className="inline-flex items-center gap-2 text-[#134a22] font-semibold hover:underline transition-all"
      >
        <ArrowLeft size={20} />
        Voltar para o início
      </button>
    </div>
  );
};