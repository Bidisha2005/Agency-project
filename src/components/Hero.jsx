import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Play, Star, Zap, ChevronDown, Mouse } from 'lucide-react';

// Particle component for background
const ParticleBackground = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.3 + 0.1,
      color: ['#3b82f6', '#8b5cf6', '#10b981'][Math.floor(Math.random() * 3)]
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
          }}
          animate={{
            y: [0, -100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            ease: "linear",
            delay: particle.id * 0.2,
          }}
        />
      ))}
    </div>
  );
};

// Floating element component
const FloatingElement = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ y: [0, -15, 0] }}
    transition={{ duration: 3, repeat: Infinity, delay }}
    className="inline-block"
  >
    {children}
  </motion.div>
);

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      
      setMousePosition({ x, y });
      
      // Add to trail for mouse trail effect
      setTrail(prev => {
        const newTrail = [...prev, { x, y, id: Date.now() }];
        if (newTrail.length > 10) newTrail.shift(); // Keep only last 10 positions
        return newTrail;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      id="home" 
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-950 via-indigo-900 to-purple-900"
    >
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Simple Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />

      {/* Prominent Mouse Trail */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {/* Main Mouse Glow */}
        <div 
          className="absolute w-[800px] h-[800px] rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, rgba(139, 92, 246, 0.15) 30%, transparent 70%)',
            filter: 'blur(40px)',
            transition: 'all 0.1s ease-out',
          }}
        />

        {/* Trail Dots */}
        {trail.map((pos, index) => (
          <div
            key={pos.id}
            className="absolute w-4 h-4 rounded-full -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              background: `radial-gradient(circle, rgba(59, 130, 246, ${0.5 - (index * 0.05)}) 0%, transparent 70%)`,
              opacity: 0.6 - (index * 0.06),
              filter: 'blur(8px)',
              transition: 'all 0.1s linear',
            }}
          />
        ))}

        {/* Additional Trail Effects */}
        <div 
          className="absolute w-[400px] h-[400px] rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
            filter: 'blur(30px)',
            transition: 'all 0.15s ease-out',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col justify-center items-center">
        {/* Animated Badge */}
        

        {/* Main Headline */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-6"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              <span className="text-white">We Craft </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient-x">
                Digital Magic
              </span>
            </h1>
            
            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="relative inline-block"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-white/90 font-light mb-2">
                Design • Develop • <span className="text-yellow-300">Elevate</span>
              </h2>
              <motion.div
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, delay: 1.5 }}
              />
            </motion.div>
          </motion.div>

      
        </div>

    

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex flex-col sm:flex-row gap-6 items-center mb-16"
        >
          {/* Primary Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-10 py-5 rounded-full font-bold text-xl hover:shadow-2xl transition-all"
          >
            <span className="relative z-10 flex items-center">
              Start Your Project
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.8 }}
            />
          </motion.button>

          {/* Secondary Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group bg-transparent text-white px-10 py-5 rounded-full font-bold text-xl border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all flex items-center"
          >
            <Play className="mr-3 h-6 w-6" fill="white" />
            Watch Showreel
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="text-center text-white/70">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center"
            >
              <Mouse className="h-8 w-8 mb-2" />
              <ChevronDown className="h-6 w-6" />
              <p className="text-sm mt-2">Scroll to explore</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}