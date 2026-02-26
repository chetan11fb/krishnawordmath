import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, Send, Copy, Trash2, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { solveMath } from './services/geminiService';

export default function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const outputRef = useRef<HTMLTextAreaElement>(null);

  const examples = [
    "Two plus five into three",
    "Solve 25 * (4 + 6)",
    "One hundred divided by four",
    "What is the square root of 144?",
    "20% of 500",
    "5 to the power of 3"
  ];

  const handleSolve = async () => {
    if (!input.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setResult('');
    
    try {
      const answer = await solveMath(input);
      setResult(answer);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput('');
    setResult('');
    setError(null);
  };

  const handleExampleClick = (example: string) => {
    setInput(example);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Background Decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-50/50 blur-[120px]" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] rounded-full bg-emerald-50/50 blur-[100px]" />
      </div>

      <main className="relative max-w-2xl mx-auto px-6 py-12 md:py-20 flex flex-col min-h-screen">
        {/* Header */}
        <header className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-white shadow-sm border border-slate-100"
          >
            <Calculator className="w-8 h-8 text-indigo-600" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Krishna <span className="text-indigo-600">Word Math</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 font-medium"
          >
            Solve math using words & numbers instantly
          </motion.p>
        </header>

        {/* Input Section */}
        <section className="space-y-6 flex-grow">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-2 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100"
          >
            <div className="relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your math equation in words or numbers..."
                className="w-full min-h-[120px] p-6 text-lg bg-transparent border-none focus:ring-0 resize-none placeholder:text-slate-400"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSolve();
                  }
                }}
              />
              
              <div className="flex items-center justify-between p-4 border-t border-slate-50">
                <button
                  onClick={handleClear}
                  className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                  title="Clear input"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                
                <button
                  onClick={handleSolve}
                  disabled={isLoading || !input.trim()}
                  className={`
                    flex items-center gap-2 px-8 py-3 rounded-2xl font-semibold transition-all
                    ${isLoading || !input.trim() 
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 active:scale-95'}
                  `}
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                  <span>Solve Now</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Examples */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-2 justify-center"
          >
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider w-full text-center mb-1 flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3" /> Try these
            </span>
            {examples.map((ex, idx) => (
              <button
                key={idx}
                onClick={() => handleExampleClick(ex)}
                className="px-4 py-2 text-sm bg-white border border-slate-100 rounded-full text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 transition-all shadow-sm"
              >
                {ex}
              </button>
            ))}
          </motion.div>

          {/* Output Section */}
          <AnimatePresence mode="wait">
            {(result || error) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                <div className={`
                  relative p-1 rounded-3xl shadow-lg
                  ${error ? 'bg-rose-50 border border-rose-100' : 'bg-white border border-slate-100'}
                `}>
                  <div className="flex items-center justify-between px-6 py-3 border-b border-slate-50">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      {error ? 'Error' : 'Result'}
                    </span>
                    {!error && result && (
                      <button
                        onClick={handleCopy}
                        className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        {copied ? (
                          <><CheckCircle2 className="w-3.5 h-3.5" /> Copied</>
                        ) : (
                          <><Copy className="w-3.5 h-3.5" /> Copy Answer</>
                        )}
                      </button>
                    )}
                  </div>
                  
                  <div className="p-6">
                    {error ? (
                      <div className="flex items-start gap-3 text-rose-600">
                        <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                        <p className="text-lg font-medium">{error}</p>
                      </div>
                    ) : (
                      <textarea
                        ref={outputRef}
                        readOnly
                        value={result}
                        placeholder="Answer will appear here..."
                        className="w-full text-2xl md:text-3xl font-bold text-slate-900 bg-transparent border-none focus:ring-0 resize-none h-auto min-h-[60px]"
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Footer */}
        <footer className="mt-auto pt-12 pb-8 text-center">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-8" />
          <p className="text-slate-400 text-sm font-medium">
            Powered by <span className="text-slate-600 font-bold">Krishna Khandelwal</span>
          </p>
        </footer>
      </main>
    </div>
  );
}
