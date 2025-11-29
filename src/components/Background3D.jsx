import React from 'react';

export function Background3D() {
  return (
    <div className="background-3d">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
      <div className="grid-overlay"></div>
      
      <style>{`
        .background-3d {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: -1;
          overflow: hidden;
          background: var(--color-background);
          transition: background-color 0.3s ease;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.6;
          animation: float 20s infinite ease-in-out;
        }

        .orb-1 {
          width: 50vw;
          height: 50vw;
          background: var(--color-primary);
          top: -10%;
          left: -10%;
          animation-delay: 0s;
        }

        .orb-2 {
          width: 40vw;
          height: 40vw;
          background: var(--color-secondary);
          bottom: -10%;
          right: -10%;
          animation-delay: -5s;
        }

        .orb-3 {
          width: 30vw;
          height: 30vw;
          background: #818cf8; /* Indigo 400 */
          top: 40%;
          left: 40%;
          animation-delay: -10s;
          opacity: 0.4;
        }

        .grid-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(var(--color-border) 1px, transparent 1px),
            linear-gradient(90deg, var(--color-border) 1px, transparent 1px);
          background-size: 50px 50px;
          opacity: 0.1;
          mask-image: radial-gradient(circle at center, black, transparent 80%);
        }

        @keyframes float {
          0% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0, 0) scale(1);
          }
        }

        /* Dark mode adjustments */
        :root.dark .orb {
          opacity: 0.3;
          filter: blur(100px);
        }
        
        :root.dark .orb-1 {
          background: #4f46e5; /* Indigo 600 */
        }
        
        :root.dark .orb-2 {
          background: #7c3aed; /* Violet 600 */
        }
        
        :root.dark .grid-overlay {
          opacity: 0.05;
        }
      `}</style>
    </div>
  );
}
