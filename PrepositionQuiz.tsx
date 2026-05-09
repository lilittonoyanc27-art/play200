import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  ArrowLeft,
  GraduationCap,
  ArrowRight,
  Info
} from 'lucide-react';
import { PREP_QUIZ_DATA } from './data';

interface PrepositionQuizProps {
  onBack: () => void;
}

const PrepositionQuiz: React.FC<PrepositionQuizProps> = ({ onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'feedback' | 'finished'>('playing');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const currentQuestion = PREP_QUIZ_DATA[currentIndex];

  const handleAnswer = (option: string) => {
    if (gameState !== 'playing') return;

    setSelectedOption(option);
    const correct = option === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setGameState('feedback');

    if (correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < PREP_QUIZ_DATA.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setGameState('playing');
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setGameState('finished');
    }
  };

  if (gameState === 'finished') {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 bg-white rounded-[60px] shadow-2xl border-4 border-slate-100">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-40 h-40 bg-brand-blue rounded-full flex items-center justify-center shadow-2xl mb-8"
        >
          <Trophy className="w-20 h-20 text-white" />
        </motion.div>
        
        <h2 className="text-6xl font-black uppercase italic tracking-tighter mb-4 text-slate-800">Ավարտ!</h2>
        <p className="text-2xl font-bold uppercase tracking-widest mb-12 text-slate-400">Քո արդյունքը</p>
        <div className="text-9xl font-black italic mb-12 text-brand-blue">{score} / {PREP_QUIZ_DATA.length}</div>

        <button 
          onClick={onBack}
          className="px-12 py-6 bg-slate-800 text-white rounded-full font-black uppercase italic tracking-widest hover:scale-105 transition-all shadow-xl"
        >
          Վերադառնալ
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-8">
      {/* Header Info */}
      <div className="flex justify-between items-center bg-white p-6 rounded-[32px] shadow-sm border-2 border-slate-50">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue">
              <GraduationCap className="w-8 h-8" />
           </div>
           <div>
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Վարժություն</p>
              <p className="text-xl font-black text-slate-800 italic">{currentIndex + 1} / {PREP_QUIZ_DATA.length}</p>
           </div>
        </div>

        <div className="flex flex-col items-center">
           <div className="text-brand-blue font-black italic text-3xl leading-none">{score}</div>
           <div className="text-[10px] font-black uppercase text-slate-300 tracking-widest mt-1">ՄԻԱՎՈՐ</div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-white p-12 sm:p-20 rounded-[60px] shadow-2xl border-t-8 border-slate-50 space-y-12 relative overflow-hidden">
          {/* Feedback Icon Overlay */}
          <AnimatePresence>
             {gameState === 'feedback' && (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.5 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0 }}
                 className="absolute top-10 right-10"
               >
                  {isCorrect ? <CheckCircle2 className="w-16 h-16 text-green-500" /> : <XCircle className="w-16 h-16 text-rose-500" />}
               </motion.div>
             )}
          </AnimatePresence>

          <div className="text-center space-y-4">
            <p className="text-slate-300 uppercase font-black tracking-[0.4em] text-xs">Լրացրու բաց թողնված մասը</p>
            <h3 className="text-4xl sm:text-7xl font-black text-slate-800 italic leading-tight tracking-tight">
               {currentQuestion.sentence.split('___')[0]}
               <span className="text-brand-blue border-b-4 border-slate-100 min-w-[80px] inline-block px-4">
                  {selectedOption || '___'}
               </span>
               {currentQuestion.sentence.split('___')[1]}
            </h3>
            <p className="text-2xl font-bold text-slate-400 uppercase tracking-widest italic">{currentQuestion.translation}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {currentQuestion.options.map((option, idx) => (
               <motion.button
                 key={idx}
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 disabled={gameState !== 'playing'}
                 onClick={() => handleAnswer(option)}
                 className={`
                    p-8 rounded-[40px] font-black uppercase italic tracking-widest text-2xl transition-all border-b-8
                    ${selectedOption === option 
                      ? (isCorrect ? 'bg-green-500 text-white border-green-700' : 'bg-rose-500 text-white border-rose-700')
                      : (gameState === 'feedback' && option === currentQuestion.correctAnswer ? 'bg-green-100 border-green-200 text-green-700' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-800 hover:text-white hover:border-slate-900 shadow-sm')}
                 `}
               >
                 {option}
               </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {gameState === 'feedback' && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 pt-6 border-t-2 border-slate-50"
              >
                <div className={`p-6 rounded-3xl flex items-start gap-4 ${isCorrect ? 'bg-green-50 text-green-700' : 'bg-rose-50 text-rose-700'}`}>
                  <Info className="w-6 h-6 shrink-0 mt-1" />
                  <div>
                    <p className="font-black uppercase italic text-xs tracking-widest mb-1">Բացատրություն</p>
                    <p className="font-bold">{currentQuestion.explanation}</p>
                  </div>
                </div>

                <button 
                  onClick={handleNext}
                  className="w-full p-6 bg-brand-blue text-white rounded-3xl font-black uppercase italic tracking-widest text-xl shadow-xl flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Հաջորդը <ArrowRight className="w-6 h-6" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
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

export default PrepositionQuiz;
