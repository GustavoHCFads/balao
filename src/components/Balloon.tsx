import { useState } from 'react';
import { motion } from 'motion/react';

interface BalloonProps {
  color: string;
  shadowColor: string;
  onPop: () => void;
}

export function Balloon({ color, shadowColor, onPop }: BalloonProps) {
  const [isPopped, setIsPopped] = useState(false);
  const [showExplosion, setShowExplosion] = useState(false);

  const handleClick = () => {
    if (isPopped) return;
    
    setShowExplosion(true);
    setIsPopped(true);
    
    // Trigger the prize reveal after explosion animation
    setTimeout(() => {
      onPop();
      setShowExplosion(false);
      // Reset balloon after some time
      setTimeout(() => {
        setIsPopped(false);
      }, 3000);
    }, 500);
  };

  return (
    <div className="relative cursor-pointer" onClick={handleClick}>
      {/* Balloon */}
      <motion.div
        className={`relative w-32 h-40 bg-gradient-to-br ${color} rounded-full ${shadowColor} shadow-2xl transform transition-transform duration-200 hover:scale-105`}
        animate={{
          y: isPopped ? 0 : [-2, 2, -2],
          rotate: isPopped ? 0 : [-1, 1, -1],
        }}
        transition={{
          duration: 3,
          repeat: isPopped ? 0 : Infinity,
          ease: "easeInOut"
        }}
        style={{
          boxShadow: isPopped ? 'none' : '0 8px 32px rgba(0,0,0,0.2)',
          opacity: isPopped ? 0 : 1,
        }}
      >
        {/* Balloon shine effect */}
        <div className="absolute top-4 left-6 w-8 h-12 bg-white/30 rounded-full blur-sm"></div>
        
        {/* String */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
          <div className="w-0.5 h-16 bg-gray-600"></div>
        </div>
      </motion.div>

      {/* Explosion Effect */}
      {showExplosion && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 2 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Explosion particles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400 rounded-full"
              style={{
                left: '50%',
                top: '50%',
              }}
              initial={{ scale: 0, x: 0, y: 0 }}
              animate={{
                scale: [0, 1, 0],
                x: Math.cos((i * 2 * Math.PI) / 12) * 100,
                y: Math.sin((i * 2 * Math.PI) / 12) * 100,
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut"
              }}
            />
          ))}
          
          {/* Central explosion */}
          <motion.div
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 0.5 }}
          >
            💥
          </motion.div>
        </motion.div>
      )}

      {/* Hover instruction */}
      <motion.div
        className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-blue-700 text-center whitespace-nowrap"
        animate={{
          opacity: isPopped ? 0 : [0.7, 1, 0.7],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        Clique para estourar! 🎯
      </motion.div>
    </div>
  );
}