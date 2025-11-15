// Theme Configuration - Colors and Design System

export const colors = {
  // Primary Colors (Orange Spectrum)
  primary: {
    orange: '#ff6b35',
    medium: '#ff8c42',
    light: '#ffa726',
    deep: '#ff5722',
    warm: '#ff9800',
  },
  
  // Background (Dark Tones)
  background: {
    deepBlack: '#0a0a0a',
    warmDarkBrown: '#1a0f0a',
    darkGray: '#1a1a1a',
    darkBrown: '#2a1510',
  },
  
  // Accent
  accent: {
    white: '#ffffff',
    lightGray: '#e0e0e0',
    mediumGray: '#9e9e9e',
  },
  
  // Glassmorphism overlay
  glass: {
    light: 'rgba(255, 107, 53, 0.1)',
    medium: 'rgba(255, 107, 53, 0.2)',
    dark: 'rgba(26, 15, 10, 0.7)',
  },
};

export const gradients = {
  background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0f0a 50%, #2a1510 100%)',
  orangeGlow: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 50%, #ffa726 100%)',
  darkToOrange: 'linear-gradient(180deg, #0a0a0a 0%, #2a1510 100%)',
};

export const shadows = {
  glow: '0 0 20px rgba(255, 107, 53, 0.3)',
  glowHover: '0 0 30px rgba(255, 107, 53, 0.5)',
  card: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
};

export const animations = {
  // Framer Motion variants
  fadeInUp: {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  },
  
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  },
  
  scaleIn: {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  },
  
  slideInLeft: {
    hidden: { x: -50, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  },
  
  slideInRight: {
    hidden: { x: 50, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  },
  
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }
};

export const typography = {
  fontFamily: 'Outfit, sans-serif',
  weights: {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  }
};

