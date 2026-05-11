import React, { useState } from 'react';
import { Header } from './components/Header';
import { RegistrationForm } from './components/RegistrationForm';
import { SuccessMessage } from './components/SuccessMessage';

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSuccess = () => {
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setIsSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-2 md:px-4">
        {/* Top Banner Image Placeholder - Representing the banner in your screenshot */}
        <div className="max-w-4xl mx-auto mt-6 rounded-xl overflow-hidden shadow-sm h-32 md:h-48 bg-gray-200 relative">
             <img 
               src="https://patitour.com.br/wp-content/uploads/2025/05/REESCREVA-SE-57.png" 
               alt="Patitour Equipe" 
               className="w-full h-full object-cover opacity-80"
             />
             <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                <h2 className="text-white text-2xl md:text-4xl font-bold uppercase tracking-widest shadow-black drop-shadow-lg text-center px-4">
                  Nosso time está crescendo!
                </h2>
             </div>
        </div>

        {isSubmitted ? (
          <SuccessMessage onReset={handleReset} />
        ) : (
          <RegistrationForm onSuccess={handleSuccess} />
        )}
      </main>

      <footer className="bg-gray-800 text-gray-400 py-6 mt-12 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Patitour Turismo Pedagógico. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;