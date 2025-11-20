import React, { useState } from 'react';
import PEIForm from './components/PEIForm';
import PEIDisplay from './components/PEIDisplay';
import { generatePEI } from './utils/generator';

function App() {
  const [peiData, setPeiData] = useState(null);
  const [studentData, setStudentData] = useState(null);

  const handleGenerate = (data) => {
    const generated = generatePEI(data);
    setStudentData(data);
    setPeiData(generated);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setPeiData(null);
    setStudentData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12 print:hidden">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">
            Gerador de PEI
          </h1>
          <p className="text-lg text-slate-600">
            Plano Educacional Individualizado para Educação Inclusiva
          </p>
        </header>

        <main>
          {!peiData ? (
            <PEIForm onGenerate={handleGenerate} />
          ) : (
            <PEIDisplay
              peiData={peiData}
              studentData={studentData}
              onReset={handleReset}
            />
          )}
        </main>

        <footer className="mt-16 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Agente PEI. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
