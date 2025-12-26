import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [step, setStep] = useState(0); // 0 = accueil, 1 = sapin animation, 2 = message final

  const nextStep = () => setStep((prev) => prev + 1);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-800 via-slate-700 to-slate-600 text-white relative overflow-hidden">

      {/* Étoiles */}
      <AnimatePresence>
        {step === 2 && (
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(#ffffff55_1px,transparent_1px)] bg-[length:20px_20px] opacity-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step === 0 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center space-y-8"
          >
            <h1 className="text-4xl font-bold">Bonjour toi ! C'est Noël 🎄</h1>
            <button
              onClick={nextStep}
              className="px-6 py-3 bg-red-600 rounded-xl text-white hover:bg-red-500 transition"
            >
              Commencer 🎁
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step === 1 && <SapinAnimation onComplete={nextStep} />}
      </AnimatePresence>

      <AnimatePresence>
        {step === 2 && (
          <motion.div
            key="final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-10 max-w-xl text-center z-10"
          >
            <h1 className="text-3xl font-bold mb-4">Joyeux Noël 🎄</h1>
            <p className="text-lg leading-relaxed">
              Thank you for coming into my life. You are actually making me smile and laugh. Thank you for your understanding. Thank you for being my biggest support and thank you for caring about me. I really appreciate you so much.
            </p>
            <p className="mt-4 text-pink-400 font-semibold text-xl">
              I love you a lot ❤️
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// -------------------------------------------
// Composant pour l'animation du sapin
function SapinAnimation({ onComplete }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Déroulement automatique de l'animation
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 1200),
      setTimeout(() => setStage(3), 1800),
      setTimeout(() => onComplete(), 3000),
    ];
    return () => timers.forEach((t) => clearTimeout(t));
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center space-y-0">
      {/* Trois triangles du sapin */}
      <motion.div
        className="w-0 h-0 border-l-[110px] border-r-[110px] border-b-[180px] border-l-transparent border-r-transparent border-b-green-600"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: stage > 0 ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
      <motion.div
        className="-mt-24 w-0 h-0 border-l-[90px] border-r-[90px] border-b-[150px] border-l-transparent border-r-transparent border-b-green-500"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: stage > 1 ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
      <motion.div
        className="-mt-20 w-0 h-0 border-l-[70px] border-r-[70px] border-b-[120px] border-l-transparent border-r-transparent border-b-green-400"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: stage > 2 ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
      <motion.div
        className="w-12 h-20 bg-amber-800 mt-2 rounded"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: stage > 0 ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
}
