import { BalloonGame } from './components/BalloonGame';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 via-sky-100 to-blue-50 relative overflow-hidden">
      {/* Clouds in background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-20 w-16 h-8 bg-white rounded-full opacity-80 blur-sm"></div>
        <div className="absolute top-16 left-16 w-12 h-6 bg-white rounded-full opacity-70 blur-sm"></div>
        <div className="absolute top-20 right-32 w-20 h-10 bg-white rounded-full opacity-75 blur-sm"></div>
        <div className="absolute top-12 right-28 w-16 h-8 bg-white rounded-full opacity-65 blur-sm"></div>
        <div className="absolute top-32 left-1/3 w-24 h-12 bg-white rounded-full opacity-70 blur-sm"></div>
        <div className="absolute top-28 left-1/3 w-18 h-9 bg-white rounded-full opacity-60 blur-sm"></div>
        <div className="absolute top-40 right-1/4 w-14 h-7 bg-white rounded-full opacity-65 blur-sm"></div>
        <div className="absolute top-16 left-3/4 w-18 h-9 bg-white rounded-full opacity-70 blur-sm"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="text-center py-6 px-4 relative">
          {/* Decorative balloons near title */}
          <div className="absolute top-4 left-8 w-8 h-10 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
          <div className="absolute top-2 right-12 w-6 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full opacity-70 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
          <div className="absolute top-8 right-32 w-7 h-9 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full opacity-65 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }}></div>
          <div className="absolute top-6 left-24 w-5 h-7 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full opacity-75 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '2.8s' }}></div>
          
          <h1 className="text-4xl text-blue-800 mb-4 relative z-10">🎈 Balões de Brinde 🎈</h1>
          <p className="text-blue-700 max-w-2xl mx-auto relative z-10">
            Clique nos balões centralizados abaixo para descobrir seus brindes! Cada cor representa uma faixa de valor diferente.
          </p>
          
          {/* Description box with balloon info */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mt-4 max-w-lg mx-auto shadow-lg border border-white/50 relative z-10">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-orange-400 to-orange-600"></div>
                <span className="text-gray-700">R$ 70+ (6 balões)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-pink-400 to-pink-600"></div>
                <span className="text-gray-700">R$ 100+ (6 balões)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-400 to-purple-600"></div>
                <span className="text-gray-700">R$ 200+ (6 balões)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600"></div>
                <span className="text-gray-700">R$ 300+ (6 balões)</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2 text-center">Total: 24 balões centralizados abaixo!</p>
          </div>
        </header>

        <div className="flex-1 relative">
          <BalloonGame />
        </div>


      </div>
    </div>
  );
}