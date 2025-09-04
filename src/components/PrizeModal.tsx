import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface PrizeModalProps {
  isOpen: boolean;
  onClose: () => void;
  prize: string | null;
  balloonColor: string;
}

export function PrizeModal({ isOpen, onClose, prize, balloonColor }: PrizeModalProps) {
  if (!isOpen || !prize) return null;

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'Laranja':
        return {
          bg: 'from-orange-400 to-orange-600',
          text: 'text-orange-100',
          accent: 'bg-orange-500',
        };
      case 'Rosa':
        return {
          bg: 'from-pink-400 to-pink-600',
          text: 'text-pink-100',
          accent: 'bg-pink-500',
        };
      case 'Roxo':
        return {
          bg: 'from-purple-400 to-purple-600',
          text: 'text-purple-100',
          accent: 'bg-purple-500',
        };
      case 'Amarelo':
        return {
          bg: 'from-yellow-400 to-yellow-600',
          text: 'text-yellow-900',
          accent: 'bg-yellow-500',
        };
      default:
        return {
          bg: 'from-blue-400 to-blue-600',
          text: 'text-blue-100',
          accent: 'bg-blue-500',
        };
    }
  };

  const colorClasses = getColorClasses(balloonColor);

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className={`bg-gradient-to-br ${colorClasses.bg} rounded-2xl p-8 max-w-sm w-full shadow-2xl relative`}
        initial={{ scale: 0, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 30,
          delay: 0.1 
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full ${colorClasses.accent} ${colorClasses.text} hover:bg-opacity-80 transition-all`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Celebration animation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
                y: [0, -50],
              }}
              transition={{
                duration: 2,
                delay: Math.random() * 0.5,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="text-center relative z-10">
          <motion.div
            className="text-6xl mb-4"
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          >
            🎉
          </motion.div>

          <h2 className={`text-2xl mb-4 ${colorClasses.text}`}>
            Parabéns!
          </h2>

          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-6">
            <p className={`text-lg ${colorClasses.text}`}>
              Você ganhou:
            </p>
            <div className={`text-xl mt-2 ${colorClasses.text} bg-white/10 rounded-lg p-3`}>
              {prize}
            </div>
          </div>

          <p className={`text-sm ${colorClasses.text} opacity-80 mb-6`}>
            Balão {balloonColor} estourado com sucesso!
          </p>

          <button
            onClick={onClose}
            className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg transition-all backdrop-blur-sm border border-white/30"
          >
            Estourar Outro Balão
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}