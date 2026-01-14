import { useEffect, useState } from 'react';
import '../style/SpotlightCursor.css';

interface Trail {
  id: number;
  x: number;
  y: number;
}

const SpotlightCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trails, setTrails] = useState<Trail[]>([]);
  const [trailId, setTrailId] = useState(0);

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

    
      setTrails((prevTrails) => [
        ...prevTrails,
        { id: trailId, x: e.clientX, y: e.clientY },
      ]);
      setTrailId((prev) => prev + 1);
    };

    window.addEventListener('mousemove', handleMouseMove);

   
    const interval = setInterval(() => {
      setTrails((prevTrails) => prevTrails.slice(-15));
    }, 50);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, [trailId]);

  return (
    <div className="spotlight-cursor-container">
      {/* Traînées */}
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="neon-trail"
          style={{
            left: `${trail.x}px`,
            top: `${trail.y}px`,
            opacity: (index / trails.length) * 0.8,
          }}
        />
      ))}

    
      <div
        className="neon-cursor"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
    </div>
  );
};

export default SpotlightCursor;