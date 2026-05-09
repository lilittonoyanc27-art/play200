import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Languages, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Lightbulb,
  ArrowLeft,
  Trophy
} from 'lucide-react';
import { TRANSLATION_DATA } from './data';

interface TranslationGameProps {
  onBack: () => void;
}

const TranslationGame: React.FC<TranslationGameProps> = ({ onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = TRANSLATION_DATA[currentIndex];

  const handleNext = () => {
    if (currentIndex < TRANSLATION_DATA.length - 1) {
      setCurrentIndex(c => c + 1);
      setAnswer('');
      setFeedback(null);
    } else {
      setFinished(true);
    }
  };

  const checkAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback) return;

    const isCorrect = answer.trim().toLowerCase() === current.armenian.toLowerCase();
    
    if (isCorrect) {
      setFeedback('correct');
      setScore(s => s + 1);
    } else {
      setFeedback('wrong');
    }
  };

  if (finished) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 bg-white rounded-[60px] shadow-2xl">
        <Trophy className="w-24 h-24 text-yellow-400 mb-8" />
        <h2 className="text-5xl font-black text-slate-800 uppercase italic mb-12 text-center">Թարգմանությունն ավարտվեց</h2>
        <div className="text-8xl font-black text-brand-blue mb-12">{score} / {TRANSLATION_DATA.length}</div>
        <button onClick={onBack} className="px-12 py-5 bg-slate-800 text-white rounded-full font-black uppercase italic tracking-widest shadow-xl">
          Վերադառնալ
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-6 py-2 bg-purple-100 text-purple-600 rounded-full text-xs font-black uppercase tracking-[0.3em]">
           <Languages className="w-4 h-4" /> Թարգմանիր նախդիրը
        </div>
        <h2 className="text-4xl sm:text-7xl font-black text-slate-800 uppercase italic tracking-tighter">ԻՆՉՊԵ՞Ս ԿԼԻՆԻ ՀԱՅԵՐԵՆ</h2>
      </div>

      <div className="bg-white p-12 sm:p-20 rounded-[60px] shadow-2xl border-b-8 border-slate-100 space-y-12">
          <div className="flex flex-col items-center gap-8">
             <motion.div 
               key={current.id}
               initial={{ x: 20, opacity: 0 }}
               animate={{ x: 0, opacity: 1 }}
               className="text-6xl sm:text-9xl font-black text-brand-blue italic tracking-tighter"
             >
                {current.spanish}
             </motion.div>

             <div className="flex items-center gap-4 text-slate-300">
                <Lightbulb className="w-5 h-5" />
                <p className="text-sm font-bold uppercase tracking-widest">{current.hint}</p>
             </div>
          </div>

          <form onSubmit={checkAnswer} className="space-y-8">
             <div className="relative">
                <input 
                   autoFocus
                   type="text" 
                   value={answer}
                   onChange={(e) => setAnswer(e.target.value)}
                   placeholder="Գրիր թարգմանությունը..."
                   className={`w-full p-8 text-3xl font-black text-center bg-slate-50 rounded-[40px] border-4 transition-all outline-none italic
                      ${feedback === 'correct' ? 'border-green-500 text-green-600' : ''}
                      ${feedback === 'wrong' ? 'border-rose-500 text-rose-600' : 'border-slate-100 focus:border-brand-blue'}
                   `}
                />
                
                <AnimatePresence>
                   {feedback && (
                     <motion.div 
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute -top-6 -right-6"
                     >
                        {feedback === 'correct' 
                          ? <div className="bg-green-500 p-4 rounded-full text-white shadow-xl"><CheckCircle2 className="w-10 h-10" /></div>
                          : <div className="bg-rose-500 p-4 rounded-full text-white shadow-xl"><XCircle className="w-10 h-10" /></div>
                        }
                     </motion.div>
                   )}
                </AnimatePresence>
             </div>

             <button 
                type="submit"
                disabled={!!feedback}
                className="w-full p-8 bg-slate-800 text-white rounded-[40px] font-black uppercase italic tracking-widest text-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
             >
               Հաստատել <ArrowRight className="inline-block ml-4 w-8 h-8" />
             </button>
          </form>

          {feedback && (
             <motion.div 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               className="space-y-6"
             >
                <div className={`text-center p-6 rounded-3xl ${feedback === 'correct' ? 'bg-green-50 text-green-700' : 'bg-rose-50 text-rose-700'}`}>
                   <p className="font-bold uppercase text-xs mb-2">
                     {feedback === 'correct' ? 'Ճիշտ է!' : 'Ճիշտ պատասխանն է՝'}
                   </p>
                   <p className="text-3xl font-black italic">{current.armenian}</p>
                </div>

                <button 
                  onClick={handleNext}
                  className="w-full p-6 bg-brand-blue text-white rounded-3xl font-black uppercase italic tracking-widest text-xl shadow-xl flex items-center justify-center gap-4"
                >
                  Հաջորդը <ArrowRight className="w-6 h-6" />
                </button>
             </motion.div>
          )}
      </div>

      <button 
        onClick={onBack}
        className="mx-auto flex items-center gap-4 bg-slate-100 hover:bg-slate-200 px-10 py-4 rounded-full text-slate-500 font-black uppercase italic tracking-widest transition-all"
      >
        <ArrowLeft className="w-5 h-5" /> Վերադառնալ
      </button>
    </div>
  );
};

export default TranslationGame;
