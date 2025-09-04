import { useState, useEffect } from 'react';
import { FloatingBalloon } from './FloatingBalloon';
import { PrizeModal } from './PrizeModal';

const prizes = {
  70: [
    '🛡️ 1 película de vidro',
    '🎧 1 fone de saquinho',
    '🔌 1 cabo de cartela barato',
    '🛡️ 1 película de vidro'
  ],
  100: [
    '🛡️ 1 película de vidro',
    '🔑 1 chaveiro',
    '🎧 1 fone de caixinha de R$19,90',
    '🔑 1 chaveiro'
  ],
  200: [
    '🎧 1 fone air dots',
    '🔌 1 kit carregador de R$29,90 tipo C ou V8',
    '🎧 1 fone Lelong',
    '🛡️ 1 película de cerâmica fosca'
  ],
  300: [
    '🎧 1 Air Pods Pro',
    '🎧 1 fone de R$59,90',
    '🔌 1 kit carregador R$39,90 tipo C ou V8',
    '🛡️ 1 película cerâmica fosca privacidade'
  ]
};

const balloonTypes = [
  { 
    level: 70, 
    color: 'from-orange-400 to-orange-600', 
    shadowColor: 'shadow-orange-200',
    name: 'Laranja',
    count: 6
  },
  { 
    level: 100, 
    color: 'from-pink-400 to-pink-600', 
    shadowColor: 'shadow-pink-200',
    name: 'Rosa',
    count: 6
  },
  { 
    level: 200, 
    color: 'from-purple-400 to-purple-600', 
    shadowColor: 'shadow-purple-200',
    name: 'Roxo',
    count: 6
  },
  { 
    level: 300, 
    color: 'from-yellow-400 to-yellow-600', 
    shadowColor: 'shadow-yellow-200',
    name: 'Amarelo',
    count: 6
  }
];

export function BalloonGame() {
  const [selectedPrize, setSelectedPrize] = useState<string | null>(null);
  const [selectedBalloonColor, setSelectedBalloonColor] = useState<string>('');
  const [showModal, setShowModal] = useState(false);
  const [balloonPositions, setBalloonPositions] = useState<Array<{
    id: string;
    level: number;
    x: number;
    y: number;
    color: string;
    shadowColor: string;
    name: string;
  }>>([]);

  useEffect(() => {
    // Generate positions for all balloons
    const positions: typeof balloonPositions = [];
    
    // Centralized clustered positions - closer to title and better centered
    const predefinedPositions = [
      // First row (top of cluster) - closer to title
      { x: 44, y: 25 },  // top-left of cluster
      { x: 48, y: 23 },  // top-center-left
      { x: 52, y: 25 },  // top-center
      { x: 56, y: 23 },  // top-center-right
      { x: 60, y: 25 },  // top-right of cluster
      
      // Second row - 20% more spacing
      { x: 42, y: 29 },  // second row left
      { x: 46, y: 27 },  // second row center-left
      { x: 50, y: 29 },  // second row center
      { x: 54, y: 27 },  // second row center-right
      { x: 58, y: 29 },  // second row right
      { x: 62, y: 27 },  // second row far right
      
      // Third row
      { x: 40, y: 33 },  // third row left
      { x: 44, y: 31 },  // third row center-left
      { x: 48, y: 33 },  // third row center
      { x: 52, y: 31 },  // third row center-right
      { x: 56, y: 33 },  // third row right
      { x: 60, y: 31 },  // third row far right
      
      // Fourth row
      { x: 42, y: 37 },  // fourth row left
      { x: 46, y: 35 },  // fourth row center-left
      { x: 50, y: 37 },  // fourth row center
      { x: 54, y: 35 },  // fourth row center-right
      { x: 58, y: 37 },  // fourth row right
      
      // Fifth row (bottom of cluster)
      { x: 44, y: 41 },  // bottom-left of cluster
      { x: 48, y: 39 },  // bottom-center-left
      { x: 52, y: 41 },  // bottom-center
      { x: 56, y: 39 },  // bottom-center-right
    ];
    
    let positionIndex = 0;
    
    balloonTypes.forEach((balloonType, typeIndex) => {
      for (let i = 0; i < balloonType.count; i++) {
        const id = `${balloonType.level}-${i}`;
        const position = predefinedPositions[positionIndex % predefinedPositions.length];
        
        // Convert percentage to pixels with controlled randomness for 20% spacing
        const x = (position.x / 100) * (typeof window !== 'undefined' ? Math.min(window.innerWidth - 100, 1200) : 1000) + Math.random() * 8;
        const y = (position.y / 100) * (typeof window !== 'undefined' ? Math.min(window.innerHeight - 150, 800) : 700) + Math.random() * 8;
        
        positions.push({
          id,
          level: balloonType.level,
          x: Math.max(10, x),
          y: Math.max(10, y),
          color: balloonType.color,
          shadowColor: balloonType.shadowColor,
          name: balloonType.name
        });
        
        positionIndex++;
      }
    });
    
    setBalloonPositions(positions);
  }, []);

  const handleBalloonPop = (level: number, balloonName: string) => {
    const availablePrizes = prizes[level as keyof typeof prizes];
    const randomPrize = availablePrizes[Math.floor(Math.random() * availablePrizes.length)];
    setSelectedPrize(randomPrize);
    setSelectedBalloonColor(balloonName);
    setShowModal(true);
  };

  return (
    <div className="relative w-full h-full min-h-screen">
      {/* Floating Balloons */}
      {balloonPositions.map((balloon) => (
        <FloatingBalloon
          key={balloon.id}
          id={balloon.id}
          color={balloon.color}
          shadowColor={balloon.shadowColor}
          initialX={balloon.x}
          initialY={balloon.y}
          onPop={() => handleBalloonPop(balloon.level, balloon.name)}
        />
      ))}

      <PrizeModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        prize={selectedPrize}
        balloonColor={selectedBalloonColor}
      />
    </div>
  );
}