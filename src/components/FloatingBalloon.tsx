import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface FloatingBalloonProps {
  color: string;
  shadowColor: string;
  onPop: () => void;
  initialX: number;
  initialY: number;
  id: string;
}

export function FloatingBalloon({ color, shadowColor, onPop, initialX, initialY, id }: FloatingBalloonProps) {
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

  // Generate unique floating pattern for each balloon (slightly more variance for 20% spacing)
  const variance = 6 + (parseInt(id.split('-')[1]) * 2); // Different variance for each balloon
  const floatingPath = {
    x: [
      initialX, 
      initialX + variance, 
      initialX - variance * 0.7, 
      initialX + variance * 0.5, 
      initialX
    ],
    y: [
      initialY, 
      initialY - variance * 0.8, 
      initialY + variance * 0.6, 
      initialY - variance * 0.4, 
      initialY
    ],
  };

  return (
    <motion.div
      className="absolute cursor-pointer z-10"
      style={{
        left: initialX,
        top: initialY,
      }}
      animate={isPopped ? {} : floatingPath}
      transition={{
        duration: 15 + (parseInt(id.split('-')[1]) * 3), // Different duration for each balloon
        repeat: isPopped ? 0 : Infinity,
        ease: "easeInOut",
        delay: parseInt(id.split('-')[1]) * 0.5, // Stagger the animations
      }}
      onClick={handleClick}
    >
      {/* Balloon */}
      <motion.div
        className={`relative w-17 h-22 bg-gradient-to-br ${color} rounded-full ${shadowColor} shadow-xl transform transition-transform duration-200 hover:scale-110`}
        animate={{
          rotate: isPopped ? 0 : [-2, 2, -2],
          scale: isPopped ? 0 : [1, 1.05, 1],
        }}
        transition={{
          duration: 4,
          repeat: isPopped ? 0 : Infinity,
          ease: "easeInOut"
        }}
        style={{
          opacity: isPopped ? 0 : 1,
        }}
      >
        {/* Balloon shine effect */}
        <div className="absolute top-2 left-3 w-4 h-7 bg-white/40 rounded-full blur-sm"></div>
        
        {/* String */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
          <div className="w-0.5 h-8 bg-gray-600"></div>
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
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-yellow-400 rounded-full"
              style={{
                left: '50%',
                top: '50%',
              }}
              initial={{ scale: 0, x: 0, y: 0 }}
              animate={{
                scale: [0, 1, 0],
                x: Math.cos((i * 2 * Math.PI) / 10) * 40,
                y: Math.sin((i * 2 * Math.PI) / 10) * 40,
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut"
              }}
            />
          ))}
          
          {/* Central explosion */}
          <motion.div
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 0.4 }}
          >
            💥
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}