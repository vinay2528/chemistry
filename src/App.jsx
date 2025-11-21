import React, { useState, useEffect } from 'react';
import { Beaker, Atom, Trash2, RotateCcw, FlaskConical, Info, CheckCircle, XCircle } from 'lucide-react';

// --- Data Definitions ---

const ELEMENTS = [
  { symbol: 'H', name: 'Hydrogen', color: 'bg-blue-100 border-blue-300 text-blue-900', atomicNumber: 1 },
  { symbol: 'O', name: 'Oxygen', color: 'bg-red-100 border-red-300 text-red-900', atomicNumber: 8 },
  { symbol: 'C', name: 'Carbon', color: 'bg-gray-600 border-gray-800 text-white', atomicNumber: 6 },
  { symbol: 'Na', name: 'Sodium', color: 'bg-purple-100 border-purple-300 text-purple-900', atomicNumber: 11 },
  { symbol: 'Cl', name: 'Chlorine', color: 'bg-green-100 border-green-300 text-green-900', atomicNumber: 17 },
  { symbol: 'N', name: 'Nitrogen', color: 'bg-indigo-100 border-indigo-300 text-indigo-900', atomicNumber: 7 },
  { symbol: 'S', name: 'Sulfur', color: 'bg-yellow-100 border-yellow-300 text-yellow-900', atomicNumber: 16 },
  { symbol: 'Fe', name: 'Iron', color: 'bg-orange-100 border-orange-300 text-orange-900', atomicNumber: 26 },
  { symbol: 'Ca', name: 'Calcium', color: 'bg-stone-100 border-stone-300 text-stone-900', atomicNumber: 20 },
  { symbol: 'K', name: 'Potassium', color: 'bg-pink-100 border-pink-300 text-pink-900', atomicNumber: 19 },
];

const RECIPES = [
  { result: 'H₂O', name: 'Water', type: 'Liquid', ingredients: { H: 2, O: 1 }, desc: 'Essential for all known forms of life.' },
  { result: 'CO₂', name: 'Carbon Dioxide', type: 'Gas', ingredients: { C: 1, O: 2 }, desc: 'A heavy colorless gas.' },
  { result: 'NaCl', name: 'Salt', type: 'Solid', ingredients: { Na: 1, Cl: 1 }, desc: 'Common table salt.' },
  { result: 'CH₄', name: 'Methane', type: 'Gas', ingredients: { C: 1, H: 4 }, desc: 'The main constituent of natural gas.' },
  { result: 'NH₃', name: 'Ammonia', type: 'Gas', ingredients: { N: 1, H: 3 }, desc: 'Used in fertilizer and cleaning products.' },
  { result: 'HCl', name: 'Hydrochloric Acid', type: 'Liquid', ingredients: { H: 1, Cl: 1 }, desc: 'A strong corrosive acid.' },
  { result: 'O₂', name: 'Oxygen Gas', type: 'Gas', ingredients: { O: 2 }, desc: 'The air we breathe.' },
  { result: 'H₂', name: 'Hydrogen Gas', type: 'Gas', ingredients: { H: 2 }, desc: 'Highly flammable gas.' },
  { result: 'H₂O₂', name: 'Hydrogen Peroxide', type: 'Liquid', ingredients: { H: 2, O: 2 }, desc: 'Used as an antiseptic and oxidizer.' },
  { result: 'Fe₂O₃', name: 'Iron Oxide', type: 'Solid', ingredients: { Fe: 2, O: 3 }, desc: 'Commonly known as rust.' },
  { result: 'H₂SO₄', name: 'Sulfuric Acid', type: 'Liquid', ingredients: { H: 2, S: 1, O: 4 }, desc: 'A highly corrosive mineral acid.' },
  { result: 'NaOH', name: 'Sodium Hydroxide', type: 'Solid', ingredients: { Na: 1, O: 1, H: 1 }, desc: 'Lye, used in soap making.' },
  { result: 'CaO', name: 'Calcium Oxide', type: 'Solid', ingredients: { Ca: 1, O: 1 }, desc: 'Quicklime, used in cement.' },
  { result: 'FeS', name: 'Iron Sulfide', type: 'Solid', ingredients: { Fe: 1, S: 1 }, desc: 'Fool\'s gold pyrite-like compound.' },
  { result: 'CO', name: 'Carbon Monoxide', type: 'Gas', ingredients: { C: 1, O: 1 }, desc: 'A colorless, odorless, toxic gas.' },
  { result: 'SO₂', name: 'Sulfur Dioxide', type: 'Gas', ingredients: { S: 1, O: 2 }, desc: 'Released by volcanic activity.' },
  { result: 'CaCl₂', name: 'Calcium Chloride', type: 'Solid', ingredients: { Ca: 1, Cl: 2 }, desc: 'Used for de-icing roads.' },
  { result: 'KCl', name: 'Potassium Chloride', type: 'Solid', ingredients: { K: 1, Cl: 1 }, desc: 'Used in fertilizers and medicine.' },
  { result: 'CS₂', name: 'Carbon Disulfide', type: 'Liquid', ingredients: { C: 1, S: 2 }, desc: 'A volatile liquid used as a solvent.' },
  { result: 'NO₂', name: 'Nitrogen Dioxide', type: 'Gas', ingredients: { N: 1, O: 2 }, desc: 'A major air pollutant.' },
  { result: 'CaCO₃', name: 'Calcium Carbonate', type: 'Solid', ingredients: { Ca: 1, C: 1, O: 3 }, desc: 'Found in rocks, pearls, and shells.' },
];

// --- Components ---

const ElementButton = ({ element, onClick }) => (
  <button
    onClick={() => onClick(element)}
    className={`${element.color} w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-md hover:scale-110 transition-transform active:scale-95 border-2 m-2`}
  >
    <span className="font-bold text-lg">{element.symbol}</span>
    <span className="text-[8px] uppercase tracking-wider opacity-80">{element.name}</span>
  </button>
);

const AtomDisplay = ({ element, index, removeAtom }) => (
  <div 
    className={`absolute ${element.color} w-12 h-12 rounded-full flex items-center justify-center shadow-sm border-2 animate-bounce-slight cursor-pointer hover:opacity-80`}
    style={{
      top: `${20 + (index % 3) * 25}%`,
      left: `${20 + (index % 4) * 15 + (Math.random() * 10)}%`,
      animationDelay: `${index * 0.1}s`,
      transition: 'all 0.5s ease'
    }}
    onClick={() => removeAtom(index)}
  >
    <span className="font-bold text-sm">{element.symbol}</span>
  </div>
);

const CompoundCard = ({ compound }) => (
  <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 mb-2 animate-fade-in">
    <div className="bg-teal-100 text-teal-700 p-2 rounded-lg">
      <FlaskConical size={20} />
    </div>
    <div>
      <div className="flex items-baseline gap-2">
        <h4 className="font-bold text-slate-800">{compound.name}</h4>
        <span className="text-xs font-mono bg-slate-100 px-1 rounded text-slate-500">{compound.result}</span>
      </div>
      <p className="text-xs text-slate-500 leading-tight mt-1">{compound.desc}</p>
    </div>
  </div>
);

// --- Main App Component ---

export default function ChemLab() {
  const [workbench, setWorkbench] = useState([]);
  const [discovered, setDiscovered] = useState([]);
  const [status, setStatus] = useState({ type: 'neutral', msg: 'Add elements to the beaker to begin.' });
  const [isReacting, setIsReacting] = useState(false);

  // Add element to workbench
  const addElement = (element) => {
    if (workbench.length >= 10) {
      setStatus({ type: 'error', msg: 'The beaker is full!' });
      return;
    }
    setWorkbench([...workbench, { ...element, id: Date.now() + Math.random() }]);
    setStatus({ type: 'neutral', msg: 'Ready to mix...' });
  };

  // Remove specific atom
  const removeAtom = (indexToRemove) => {
    setWorkbench(workbench.filter((_, index) => index !== indexToRemove));
    setStatus({ type: 'neutral', msg: 'Atom removed.' });
  };

  // Clear workbench
  const clearBench = () => {
    setWorkbench([]);
    setStatus({ type: 'neutral', msg: 'Beaker cleaned.' });
  };

  // The Core Logic: Check recipes against workbench contents
  const handleReaction = () => {
    if (workbench.length === 0) {
      setStatus({ type: 'error', msg: 'The beaker is empty.' });
      return;
    }

    setIsReacting(true);

    // Count atoms on bench
    const counts = workbench.reduce((acc, atom) => {
      acc[atom.symbol] = (acc[atom.symbol] || 0) + 1;
      return acc;
    }, {});

    setTimeout(() => {
      // Find match
      const match = RECIPES.find(recipe => {
        const rKeys = Object.keys(recipe.ingredients);
        const cKeys = Object.keys(counts);
        
        // Check valid ingredient types
        const allIngredientsPresent = rKeys.every(k => counts[k]);
        const noExtraIngredients = cKeys.every(k => recipe.ingredients[k]);
        
        if (!allIngredientsPresent || !noExtraIngredients) return false;

        // Check exact quantities
        return rKeys.every(key => recipe.ingredients[key] === counts[key]);
      });

      if (match) {
        setStatus({ type: 'success', msg: `Success! Created ${match.name} (${match.result})` });
        
        // Add to discovered list if not already there
        if (!discovered.find(d => d.result === match.result)) {
          setDiscovered([match, ...discovered]);
        }
        
        setWorkbench([]); // Clear bench on success
      } else {
        setStatus({ type: 'error', msg: 'Reaction failed. Unstable mixture or incorrect ratio.' });
      }
      
      setIsReacting(false);
    }, 800); // Fake processing delay for effect
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 p-4 md:p-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Header */}
        <div className="lg:col-span-12 flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Atom size={28} />
            </div>
            <h1 className="text-2xl font-bold text-slate-800">ChemLab</h1>
          </div>
          <div className="text-sm text-slate-500 hidden sm:block">
            Discovered: {discovered.length} / {RECIPES.length}
          </div>
        </div>

        {/* Left Column: Element Picker */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <h2 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
            <Info size={16} /> Elements
          </h2>
          <div className="flex flex-wrap justify-center lg:justify-start">
            {ELEMENTS.map(el => (
              <ElementButton key={el.symbol} element={el} onClick={addElement} />
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-4 text-center">
            Click elements to add them to the beaker.
          </p>
        </div>

        {/* Center Column: Workbench */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          
          {/* Status Bar */}
          <div className={`
            p-3 rounded-lg border flex items-center gap-3 transition-colors duration-300
            ${status.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' : 
              status.type === 'success' ? 'bg-green-50 border-green-200 text-green-700' : 
              'bg-white border-slate-200 text-slate-600'}
          `}>
            {status.type === 'error' ? <XCircle size={20} /> : 
             status.type === 'success' ? <CheckCircle size={20} /> : 
             <Info size={20} />}
            <span className="font-medium">{status.msg}</span>
          </div>

          {/* The Beaker Area */}
          <div className="relative h-96 bg-white rounded-2xl shadow-inner border-4 border-slate-200 overflow-hidden flex items-end justify-center">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
            
            {/* Glass Reflection */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/20 to-transparent pointer-events-none z-10"></div>

            {/* Liquid/Content Container */}
            <div className="relative w-full h-full p-4">
               {workbench.length === 0 && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-300 pointer-events-none">
                   <Beaker size={64} strokeWidth={1} />
                   <p className="mt-2">Workbench Empty</p>
                 </div>
               )}
               
               {/* Floating Atoms */}
               {workbench.map((atom, idx) => (
                 <AtomDisplay 
                   key={atom.id} 
                   element={atom} 
                   index={idx} 
                   removeAtom={removeAtom}
                 />
               ))}
            </div>

            {/* Beaker Bottom Detail */}
            <div className="absolute bottom-0 w-full h-4 bg-slate-200/50 backdrop-blur-sm border-t border-slate-300"></div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={clearBench}
              className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-600 py-3 rounded-xl font-semibold transition-colors"
            >
              <Trash2 size={18} /> Clear
            </button>
            <button 
              onClick={handleReaction}
              disabled={isReacting || workbench.length === 0}
              className={`
                flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white shadow-lg transition-all
                ${isReacting ? 'bg-blue-400 scale-95' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-200 active:scale-95'}
                ${workbench.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {isReacting ? <RotateCcw className="animate-spin" /> : <FlaskConical />}
              {isReacting ? 'Mixing...' : 'Combine'}
            </button>
          </div>
        </div>

        {/* Right Column: Discovery Log */}
        <div className="lg:col-span-3 bg-slate-100/50 rounded-xl border border-slate-200 p-4 h-[600px] flex flex-col">
          <h2 className="font-semibold text-slate-700 mb-4">Discovery Log</h2>
          
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {discovered.length === 0 ? (
              <div className="text-center py-10 text-slate-400">
                <p className="text-sm">No compounds discovered yet.</p>
                <p className="text-xs mt-2">Try mixing 2 Hydrogen + 1 Oxygen!</p>
              </div>
            ) : (
              discovered.map((comp, i) => (
                <CompoundCard key={i} compound={comp} />
              ))
            )}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes bounce-slight {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slight {
          animation: bounce-slight 3s infinite ease-in-out;
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}