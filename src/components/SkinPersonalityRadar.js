import React from 'react';

const SkinPersonalityRadar = ({ personality }) => {
  if (!personality) return null;

  const traits = Object.entries(personality);
  const angleStep = (2 * Math.PI) / traits.length;

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-full h-full" viewBox="0 0 200 200">
        {/* Grid circles */}
        {[20, 40, 60, 80].map(r => (
          <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        ))}
        
        {/* Grid lines */}
        {traits.map((_, i) => {
          const angle = i * angleStep - Math.PI/2;
          const x = 100 + 80 * Math.cos(angle);
          const y = 100 + 80 * Math.sin(angle);
          return (
            <line key={i} x1="100" y1="100" x2={x} y2={y} stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
          );
        })}
        
        {/* Personality polygon */}
        <polygon
          points={traits.map(([_, value], i) => {
            const angle = i * angleStep - Math.PI/2;
            const r = (value / 100) * 80;
            const x = 100 + r * Math.cos(angle);
            const y = 100 + r * Math.sin(angle);
            return `${x},${y}`;
          }).join(' ')}
          fill="rgba(139, 92, 246, 0.3)"
          stroke="rgb(139, 92, 246)"
          strokeWidth="2"
        />
        
        {/* Labels */}
        {traits.map(([trait, value], i) => {
          const angle = i * angleStep - Math.PI/2;
          const x = 100 + 95 * Math.cos(angle);
          const y = 100 + 95 * Math.sin(angle);
          return (
            <text
              key={trait}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-white text-xs font-medium"
            >
              {trait}
            </text>
          );
        })}
      </svg>
    </div>
  );
};

export default SkinPersonalityRadar;
