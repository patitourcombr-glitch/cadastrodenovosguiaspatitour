import React from 'react';
import { Bus } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-[#134a22] text-white py-8 px-4 shadow-lg">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex justify-center mb-4">
          {/* Placeholder for Logo - using an icon for now */}
          <div className="bg-white p-3 rounded-full bg-opacity-10 backdrop-blur-sm">
            <Bus size={48} className="text-white" />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">
          Patitour Turismo Pedagógico
        </h1>
        <h2 className="text-xl md:text-2xl font-light opacity-90">
          Quero fazer parte da equipe
        </h2>
      </div>
    </header>
  );
};