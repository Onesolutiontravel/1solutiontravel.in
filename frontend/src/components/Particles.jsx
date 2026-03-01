import React, { useEffect, useRef, useState } from 'react';

export const Particles = () => {
   const canvasRef = useRef(null);
   const [isMobile, setIsMobile] = useState(false);

   useEffect(() => {
      // Detect mobile devices
      const checkMobile = () => {
         setIsMobile(window.innerWidth < 768);
      };
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
   }, []);

   useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const particles = [];
      // Reduce particle count on mobile for performance
      const particleCount = isMobile ? 15 : 50;

      class Particle {
         constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * -1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
         }

         update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.y < 0) {
               this.y = canvas.height;
               this.x = Math.random() * canvas.width;
            }

            if (this.x < 0 || this.x > canvas.width) {
               this.x = Math.random() * canvas.width;
            }
         }

         draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
         }
      }

      for (let i = 0; i < particleCount; i++) {
         particles.push(new Particle());
      }

      let animationFrameId;

      function animate() {
         ctx.clearRect(0, 0, canvas.width, canvas.height);

         for (let particle of particles) {
            particle.update();
            particle.draw();
         }

         animationFrameId = requestAnimationFrame(animate);
      }

      animate();

      const handleResize = () => {
         canvas.width = window.innerWidth;
         canvas.height = window.innerHeight;
      };

      window.addEventListener('resize', handleResize);

      return () => {
         window.removeEventListener('resize', handleResize);
         if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
         }
      };
   }, [isMobile]);

   return (
      <canvas
         ref={canvasRef}
         className="absolute inset-0 z-10 pointer-events-none"
         style={{ opacity: isMobile ? 0.3 : 0.6 }}
      />
   );
};

export default Particles;
