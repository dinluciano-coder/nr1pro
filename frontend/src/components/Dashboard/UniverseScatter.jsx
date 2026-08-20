import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, Eye, Filter } from 'lucide-react';

export default function UniverseScatter({ userPoint, universePoints = [], sector }) {
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [sectorFilter, setSectorFilter] = useState('all');

  // Fallback / default universe points if empty
  const points = useMemo(() => {
    if (universePoints && universePoints.length > 0) {
      return universePoints;
    }
    // Generate realistic distribution of 120 points
    const fallback = [];
    const sectors = ['Tecnologia & Software', 'Finanças & Bancário', 'Saúde & Farmacêutica', 'Marketing & Criativo', 'Outros'];
    for (let i = 0; i < 120; i++) {
      // Gaussian-ish cluster around (58, 62)
      const u1 = Math.random();
      const u2 = Math.random();
      const randX = Math.sqrt(-2.0 * Math.log(u1 || 0.01)) * Math.cos(2.0 * Math.PI * u2);
      const randY = Math.sqrt(-2.0 * Math.log(u1 || 0.01)) * Math.sin(2.0 * Math.PI * u2);
      
      const happiness = Math.min(96, Math.max(8, Math.round(58 + randX * 18)));
      const expectation = Math.min(98, Math.max(10, Math.round(62 + randY * 16)));
      
      const roleList = ['Analista Júnior', 'Analista Pleno', 'Analista Sênior', 'Coordenador', 'Gerente', 'Diretor'];
      fallback.push({
        id: `anon-${i}`,
        happiness,
        expectation,
        sector: sectors[i % sectors.length],
        role: roleList[i % roleList.length],
        size: (i % 3) + 2.5,
      });
    }
    return fallback;
  }, [universePoints]);

  const filteredPoints = useMemo(() => {
    if (sectorFilter === 'all') return points;
    return points.filter(p => p.sector === sector || (sectorFilter === 'my_sector' && p.sector === sector));
  }, [points, sectorFilter, sector]);

  // User coordinate
  const userX = Math.min(95, Math.max(5, userPoint?.happiness || 50));
  const userY = Math.min(95, Math.max(5, userPoint?.expectation || 50));

  return (
    <div className="w-full flex flex-col">
      {/* Header with Title and Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-bold text-white font-display flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin" style={{ animationDuration: '8s' }} />
            Onde você está no Universo (Mapa Estelar)
          </h4>
          <p className="text-[11px] text-slate-400">
            Cada ponto representa um profissional anônimo no ecossistema
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-400 flex items-center gap-1">
            <Filter className="w-3 h-3 text-cyan-400" />
          </span>
          <button
            onClick={() => setSectorFilter('all')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-all border ${
              sectorFilter === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
            }`}
          >
            Todos ({points.length})
          </button>
          {sector && (
            <button
              onClick={() => setSectorFilter('my_sector')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-all border ${
                sectorFilter === 'my_sector'
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                  : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
              }`}
            >
              Meu Setor
            </button>
          )}
        </div>
      </div>

      {/* Universe Canvas / SVG Box */}
      <div className="relative w-full h-[320px] md:h-[360px] rounded-2xl bg-[#060a17]/90 border border-purple-500/20 overflow-hidden backdrop-blur-xl p-4 shadow-inner">
        {/* Subtle Quadrant Grid Lines */}
        <div className="absolute inset-x-4 top-1/2 h-[1px] bg-white/[0.08] border-dashed border-t border-white/15" />
        <div className="absolute inset-y-4 left-1/2 w-[1px] bg-white/[0.08] border-dashed border-l border-white/15" />

        {/* Quadrant Labels */}
        <span className="absolute top-3 right-4 text-[9px] uppercase tracking-wider font-bold text-emerald-400/60 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/20">
          ★ Zona de Fluxo Cósmico
        </span>
        <span className="absolute top-3 left-4 text-[9px] uppercase tracking-wider font-bold text-amber-400/60 bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/20">
          ▲ Esforço / Dissonância
        </span>
        <span className="absolute bottom-3 right-4 text-[9px] uppercase tracking-wider font-bold text-cyan-400/60 bg-cyan-500/5 px-2 py-0.5 rounded border border-cyan-500/20">
          ● Conforto Desconectado
        </span>
        <span className="absolute bottom-3 left-4 text-[9px] uppercase tracking-wider font-bold text-rose-400/60 bg-rose-500/5 px-2 py-0.5 rounded border border-rose-500/20">
          ✖ Risco Psicossocial (NR-1)
        </span>

        {/* Axis Labels */}
        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 text-[10px] font-semibold text-slate-400 flex items-center gap-1.5 pointer-events-none">
          <span>Felicidade & Bem-Estar ➔</span>
        </div>
        <div className="absolute top-1/2 left-2 transform -translate-y-1/2 -rotate-90 origin-left text-[10px] font-semibold text-slate-400 flex items-center gap-1.5 pointer-events-none">
          <span>Alinhamento & Propósito ➔</span>
        </div>

        {/* Anonymous Star Points */}
        {filteredPoints.map((pt) => {
          // X: happiness (0 - 100), Y: expectation (0 - 100, inverted for CSS top)
          const leftPct = `${Math.min(93, Math.max(7, pt.happiness))}%`;
          const topPct = `${Math.min(93, Math.max(7, 100 - pt.expectation))}%`;
          const isSelected = selectedPoint?.id === pt.id;

          return (
            <motion.button
              key={pt.id}
              type="button"
              onClick={() => setSelectedPoint(pt)}
              onMouseEnter={() => setSelectedPoint(pt)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer focus:outline-none transition-transform hover:scale-150"
              style={{
                left: leftPct,
                top: topPct,
                width: `${pt.size || 3.5}px`,
                height: `${pt.size || 3.5}px`,
                backgroundColor: isSelected ? '#a855f7' : 'rgba(168, 85, 247, 0.45)',
                boxShadow: isSelected
                  ? '0 0 12px #a855f7'
                  : '0 0 4px rgba(168, 85, 247, 0.3)',
              }}
            />
          );
        })}

        {/* USER'S SUPERNOVA GLOWING POINT */}
        <div
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-30"
          style={{
            left: `${userX}%`,
            top: `${100 - userY}%`,
          }}
        >
          {/* Multi-Ring Pulsing Flare */}
          <motion.div
            animate={{
              scale: [1, 2.2, 1],
              opacity: [0.8, 0, 0.8],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeOut"
            }}
            className="absolute -inset-3 rounded-full bg-cyan-400/40 pointer-events-none"
          />

          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.9, 0.4, 0.9],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -inset-1.5 rounded-full bg-cyan-300/60 pointer-events-none blur-[2px]"
          />

          {/* User Core Star */}
          <div className="relative w-4 h-4 rounded-full bg-gradient-to-tr from-cyan-300 to-white border-2 border-white shadow-[0_0_20px_#06b6d4,0_0_10px_#ffffff] flex items-center justify-center cursor-pointer">
            <span className="w-1 h-1 rounded-full bg-cyan-900" />
          </div>

          {/* Floating User Badge Pin */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-7 left-1/2 transform -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-cyan-500/90 text-slate-950 font-extrabold text-[10px] shadow-[0_0_12px_rgba(6,182,212,0.8)] pointer-events-none flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            VOCÊ ({Math.round(userX)}%, {Math.round(userY)}%)
          </motion.div>
        </div>

        {/* Point Detail Tooltip */}
        {selectedPoint && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute bottom-4 right-4 max-w-[200px] p-2.5 rounded-xl bg-[#0b1228]/95 backdrop-blur-xl border border-purple-500/40 shadow-2xl text-[11px] z-40"
          >
            <div className="flex items-center justify-between gap-2 font-bold text-purple-300 mb-1">
              <span>Profissional Anônimo</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-500/20">
                {selectedPoint.role || 'Geral'}
              </span>
            </div>
            <p className="text-slate-300 text-[10px] mb-1">
              Setor: {selectedPoint.sector || 'Tecnologia'}
            </p>
            <div className="flex justify-between text-[10px] text-slate-400 border-t border-white/10 pt-1">
              <span>Felicidade: <strong className="text-white">{selectedPoint.happiness}%</strong></span>
              <span>Alinhamento: <strong className="text-white">{selectedPoint.expectation}%</strong></span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
