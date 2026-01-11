import React from 'react';
import Calculator from './components/Calculator';
import { Calculator as CalculatorIcon } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-3 text-slate-300">
            <div className="p-3 bg-slate-800 rounded-xl shadow-lg border border-slate-700">
                <CalculatorIcon size={28} className="text-cyan-400" />
            </div>
            <h1 className="text-2xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                React Calculator
            </h1>
        </div>
        <Calculator />
        <p className="text-slate-500 text-sm mt-4 font-medium">
          Designed with React & Tailwind
        </p>
      </div>
    </div>
  );
};

export default App;