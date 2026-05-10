import { motion } from "motion/react";
import { useMemo } from "react";

// Generate random particles for the background
const generateParticles = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));
};

// Generate floating geometric shapes
const generateShapes = (count: number) => {
  const shapes = ['circle', 'square', 'triangle'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    type: shapes[Math.floor(Math.random() * shapes.length)],
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 60 + 20,
    rotation: Math.random() * 360,
    duration: Math.random() * 30 + 20,
    delay: Math.random() * 5,
  }));
};

export function AnimatedBackground() {
  const particles = useMemo(() => generateParticles(50), []);
  const shapes = useMemo(() => generateShapes(8), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(800px circle at 20% 30%, hsl(var(--primary) / 0.08), transparent 50%), radial-gradient(600px circle at 80% 70%, hsl(var(--accent) / 0.06), transparent 50%)",
            "radial-gradient(800px circle at 80% 70%, hsl(var(--primary) / 0.08), transparent 50%), radial-gradient(600px circle at 20% 30%, hsl(var(--accent) / 0.06), transparent 50%)",
            "radial-gradient(800px circle at 50% 50%, hsl(var(--primary) / 0.08), transparent 50%), radial-gradient(600px circle at 30% 80%, hsl(var(--accent) / 0.06), transparent 50%)",
          ]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-primary/10"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating geometric shapes */}
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: "linear",
          }}
        >
          {shape.type === 'circle' && (
            <div
              className="rounded-full border border-primary/10"
              style={{
                width: shape.size,
                height: shape.size,
              }}
            />
          )}
          {shape.type === 'square' && (
            <div
              className="border border-primary/10"
              style={{
                width: shape.size,
                height: shape.size,
                transform: `rotate(${shape.rotation}deg)`,
              }}
            />
          )}
          {shape.type === 'triangle' && (
            <div
              className="border-l border-r border-b border-primary/10"
              style={{
                width: 0,
                height: 0,
                borderLeftWidth: shape.size / 2,
                borderRightWidth: shape.size / 2,
                borderBottomWidth: shape.size,
                borderLeftColor: 'transparent',
                borderRightColor: 'transparent',
                transform: `rotate(${shape.rotation}deg)`,
              }}
            />
          )}
        </motion.div>
      ))}

      {/* Animated lines/connections */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'currentColor', stopOpacity: 0 }} />
            <stop offset="50%" style={{ stopColor: 'currentColor', stopOpacity: 0.3 }} />
            <stop offset="100%" style={{ stopColor: 'currentColor', stopOpacity: 0 }} />
          </linearGradient>
        </defs>

        <motion.path
          d="M0,200 Q400,100 800,300"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="2"
          className="text-primary/15"
          pathLength={0}
          animate={{
            pathLength: [0, 1, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.path
          d="M100,400 Q500,200 900,500"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="2"
          className="text-primary/15"
          pathLength={0}
          animate={{
            pathLength: [0, 1, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />
      </svg>

      {/* Pulsing grid overlay */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
        animate={{
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}