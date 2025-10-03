import React, { useRef, useEffect } from 'react';

 
 function AnimatedStarsBackground() {
   const canvasRef = useRef(null);
   useEffect(() => {
     const canvas = canvasRef.current;
     const ctx = canvas.getContext('2d');
     let width = window.innerWidth;
     let height = window.innerHeight;
     canvas.width = width;
     canvas.height = height;
 
     let stars = Array.from({ length: 120 }, () => ({
       x: Math.random() * width,
       y: Math.random() * height,
       r: Math.random() * 1.5 + 0.5,
       speed: Math.random() * 1.5 + 0.5,
       alpha: Math.random() * 0.5 + 0.5
     }));
 
     function draw() {
       ctx.clearRect(0, 0, width, height);
       for (let star of stars) {
         ctx.save();
         ctx.globalAlpha = star.alpha;
         ctx.beginPath();
         ctx.arc(star.x, star.y, star.r, 0, 2 * Math.PI);
         ctx.fillStyle = '#fff';
         ctx.shadowColor = '#fff';
         ctx.shadowBlur = 8;
         ctx.fill();
         ctx.restore();
       }
     }
 
     function update() {
       for (let star of stars) {
         star.y += star.speed;
         if (star.y > height) {
           star.x = Math.random() * width;
           star.y = -star.r;
           star.r = Math.random() * 1.5 + 0.5;
           star.speed = Math.random() * 1.5 + 0.5;
           star.alpha = Math.random() * 0.5 + 0.5;
         }
       }
     }
 
     let animationId;
     function animate() {
       draw();
       update();
       animationId = requestAnimationFrame(animate);
     }
     animate();
 
     function handleResize() {
       width = window.innerWidth;
       height = window.innerHeight;
       canvas.width = width;
       canvas.height = height;
     }
     window.addEventListener('resize', handleResize);
 
     return () => {
       cancelAnimationFrame(animationId);
       window.removeEventListener('resize', handleResize);
     };
   }, []);
 
   return (
     <canvas
       ref={canvasRef}
       style={{
         position: 'fixed',
         top: 0,
         left: 0,
         width: '100vw',
         height: '100vh',
         zIndex: -1,
         pointerEvents: 'none',
         background: 'linear-gradient(to bottom, #060631ff 0%, #1a1269ff 100%)'
       }}
     />
   );
 }


export default AnimatedStarsBackground