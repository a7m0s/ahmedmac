import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';

const Background3D = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 3D floating elements
    const elements = [
      { x: 100, y: 100, size: 20, speed: 0.5, type: 'milk' },
      { x: 300, y: 200, size: 15, speed: 0.3, type: 'cheese' },
      { x: 500, y: 150, size: 25, speed: 0.7, type: 'yogurt' },
      { x: 700, y: 300, size: 18, speed: 0.4, type: 'butter' },
      { x: 900, y: 250, size: 22, speed: 0.6, type: 'cream' },
    ];

    const drawElement = (element, time) => {
      const y = element.y + Math.sin(time * element.speed) * 30;
      const opacity = 0.1 + Math.sin(time * 0.5) * 0.05;
      
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = '#e3f2fd';
      
      // Draw 3D circle with shadow
      const gradient = ctx.createRadialGradient(
        element.x, y, 0,
        element.x, y, element.size
      );
      gradient.addColorStop(0, '#ffffff');
      gradient.addColorStop(1, '#e3f2fd');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(element.x, y, element.size, 0, Math.PI * 2);
      ctx.fill();
      
      // Add shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 5;
      ctx.shadowOffsetY = 5;
      ctx.fill();
      
      ctx.restore();
    };

    const animate = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      elements.forEach(element => {
        drawElement(element, time * 0.001);
      });
      
      animationId = requestAnimationFrame(animate);
    };

    animate(0);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
        }}
      />
      
      {/* 3D Gradient Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, rgba(227, 242, 253, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
};

export default Background3D; 