import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Volume2, VolumeX, Play, Pause, Heart, Moon, Wind, ShieldCheck } from 'lucide-react';

export default function ZenDecompressionModal({ isOpen, onClose }) {
  const [phase, setPhase] = useState('ready'); // 'ready' | 'inhale' | 'hold' | 'exhale'
  const [timer, setTimer] = useState(4);
  const [cycleCount, setCycleCount] = useState(0);
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const [soundType, setSoundType] = useState('binaural'); // 'binaural' | 'waves' | 'rain'
  const [volume, setVolume] = useState(0.5);

  const audioCtxRef = useRef(null);
  const soundNodesRef = useRef([]);

  // 4-7-8 Breathing Cycle State Machine
  useEffect(() => {
    if (!isOpen) {
      stopAudio();
      setPhase('ready');
      setCycleCount(0);
      return;
    }

    if (phase === 'ready') return;

    let countdown = timer;
    const interval = setInterval(() => {
      countdown -= 1;
      if (countdown > 0) {
        setTimer(countdown);
      } else {
        // Transition to next breathing stage
        if (phase === 'inhale') {
          setPhase('hold');
          setTimer(7);
        } else if (phase === 'hold') {
          setPhase('exhale');
          setTimer(8);
        } else if (phase === 'exhale') {
          setCycleCount(prev => prev + 1);
          setPhase('inhale');
          setTimer(4);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, phase]);

  const startBreathing = () => {
    setPhase('inhale');
    setTimer(4);
    if (!isPlayingSound) {
      startAudio(soundType);
    }
  };

  // Web Audio API Procedural Sound Generator (Zero External Assets, 100% Offline & Pure)
  const startAudio = (type) => {
    try {
      stopAudio();
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume * 0.35, ctx.currentTime);
      masterGain.connect(ctx.destination);

      if (type === 'binaural') {
        // 432 Hz + 438 Hz (6 Hz Theta Wave for Deep Relaxation)
        const oscL = ctx.createOscillator();
        const oscR = ctx.createOscillator();
        const merger = ctx.createChannelMerger(2);

        oscL.type = 'sine';
        oscL.frequency.setValueAtTime(144, ctx.currentTime); // Harmonic of 432Hz

        oscR.type = 'sine';
        oscR.frequency.setValueAtTime(148, ctx.currentTime); // 4Hz difference theta

        oscL.connect(merger, 0, 0);
        oscR.connect(merger, 0, 1);
        merger.connect(masterGain);

        oscL.start();
        oscR.start();
        soundNodesRef.current = [oscL, oscR, masterGain];
      } else if (type === 'waves' || type === 'rain') {
        // Pink/Brownian noise simulation for ocean waves / gentle rain
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99 * b0 + white * 0.05;
          b1 = 0.95 * b1 + white * 0.08;
          b2 = 0.85 * b2 + white * 0.12;
          output[i] = (b0 + b1 + b2) * 0.25;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = type === 'waves' ? 'lowpass' : 'bandpass';
        filter.frequency.setValueAtTime(type === 'waves' ? 380 : 800, ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(masterGain);
        whiteNoise.start();

        soundNodesRef.current = [whiteNoise, masterGain];
      }

      setIsPlayingSound(true);
    } catch (err) {
      console.warn('Web Audio API not allowed yet:', err);
    }
  };

  const stopAudio = () => {
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch (e) {}
      audioCtxRef.current = null;
    }
    soundNodesRef.current = [];
    setIsPlayingSound(false);
  };

  const toggleSound = () => {
    if (isPlayingSound) {
      stopAudio();
    } else {
      startAudio(soundType);
    }
  };

  const changeSound = (newType) => {
    setSoundType(newType);
    if (isPlayingSound) {
      startAudio(newType);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-2xl rounded-3xl bg-gradient-to-b from-[#091129] via-[#050b1a] to-[#02050f] border border-cyan-500/30 p-5 sm:p-8 shadow-[0_0_80px_rgba(6,182,212,0.3)] flex flex-col items-center justify-between min-h-[540px] overflow-hidden"
        >
          {/* Top glow accent */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

          {/* Header */}
          <div className="w-full flex items-center justify-between border-b border-white/10 pb-3 mb-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
                <Wind className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold font-display text-white flex items-center gap-2">
                  Cápsula de Descompressão NR1pro
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">
                  Técnica Neurofisiológica 4-7-8 • Redução de Cortisol
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                stopAudio();
                onClose();
              }}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Central Breathing Orb Visualization */}
          <div className="relative my-6 flex flex-col items-center justify-center">
            {/* Outer Pulsing Glow Rings */}
            <motion.div
              animate={{
                scale: phase === 'inhale' ? 1.6 : phase === 'hold' ? 1.6 : phase === 'exhale' ? 1 : 1.1,
                opacity: phase === 'inhale' ? 0.8 : phase === 'hold' ? 0.9 : phase === 'exhale' ? 0.3 : 0.4,
              }}
              transition={{
                duration: phase === 'inhale' ? 4 : phase === 'hold' ? 0.4 : phase === 'exhale' ? 8 : 2,
                ease: 'easeInOut',
              }}
              className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-cyan-500/30 via-purple-500/25 to-emerald-500/30 blur-2xl pointer-events-none"
            />

            {/* Main Interactive Orb */}
            <motion.div
              animate={{
                scale: phase === 'inhale' ? 1.4 : phase === 'hold' ? 1.4 : phase === 'exhale' ? 0.9 : 1,
              }}
              transition={{
                duration: phase === 'inhale' ? 4 : phase === 'hold' ? 0.5 : phase === 'exhale' ? 8 : 2,
                ease: 'easeInOut',
              }}
              className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br from-cyan-400/20 via-purple-600/30 to-slate-900 border-2 border-cyan-400/60 shadow-[0_0_50px_rgba(6,182,212,0.6)] flex flex-col items-center justify-center p-4 text-center select-none"
            >
              {phase === 'ready' && (
                <button
                  onClick={startBreathing}
                  className="flex flex-col items-center gap-2 text-cyan-300 hover:text-white transition-all cursor-pointer"
                >
                  <Play className="w-10 h-10 fill-cyan-400 text-cyan-400 ml-1 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider">Iniciar Respiração</span>
                </button>
              )}

              {phase === 'inhale' && (
                <motion.div
                  key="inhale"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-xs uppercase font-extrabold tracking-widest text-cyan-300">INSPIRE</span>
                  <span className="text-4xl font-black text-white font-display my-1">{timer}s</span>
                  <span className="text-[10px] text-slate-300">Pelo nariz suavemente</span>
                </motion.div>
              )}

              {phase === 'hold' && (
                <motion.div
                  key="hold"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-xs uppercase font-extrabold tracking-widest text-amber-300">RETENHA</span>
                  <span className="text-4xl font-black text-white font-display my-1">{timer}s</span>
                  <span className="text-[10px] text-slate-300">Segure o ar no peito</span>
                </motion.div>
              )}

              {phase === 'exhale' && (
                <motion.div
                  key="exhale"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-300">EXPIRE</span>
                  <span className="text-4xl font-black text-white font-display my-1">{timer}s</span>
                  <span className="text-[10px] text-slate-300">Pela boca devagar</span>
                </motion.div>
              )}
            </motion.div>

            {/* Cycle Count Badge */}
            {phase !== 'ready' && (
              <span className="mt-4 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-[11px] font-mono font-bold">
                Ciclo Concluído: {cycleCount} de 4
              </span>
            )}
          </div>

          {/* Sound Controls & Audio Landscape Bar */}
          <div className="w-full bg-slate-900/70 border border-white/10 rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={toggleSound}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${
                  isPlayingSound
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                    : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
                }`}
                title={isPlayingSound ? 'Silenciar som' : 'Tocar som ambiente'}
              >
                {isPlayingSound ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/5 text-xs">
                <button
                  onClick={() => changeSound('binaural')}
                  className={`px-2.5 py-1 rounded-lg transition-all text-[11px] font-semibold cursor-pointer ${
                    soundType === 'binaural'
                      ? 'bg-purple-500/30 text-purple-300 border border-purple-500/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🧠 432Hz Binaural
                </button>
                <button
                  onClick={() => changeSound('waves')}
                  className={`px-2.5 py-1 rounded-lg transition-all text-[11px] font-semibold cursor-pointer ${
                    soundType === 'waves'
                      ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-500/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🌊 Ondas do Mar
                </button>
                <button
                  onClick={() => changeSound('rain')}
                  className={`px-2.5 py-1 rounded-lg transition-all text-[11px] font-semibold cursor-pointer ${
                    soundType === 'rain'
                      ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🌧️ Chuva Suave
                </button>
              </div>
            </div>

            <div className="text-[10.5px] text-slate-400 text-center sm:text-right">
              <span className="text-emerald-400 font-bold">✓ 3 minutos</span> ativam o sistema nervoso parassimpático.
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
