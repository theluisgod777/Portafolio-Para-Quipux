import { createGlobalStyle } from "styled-components"

const GlobalStyles = createGlobalStyle`
  /* Enhanced global styles with better typography and modern design */
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    font-size: 16px;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.6;
    font-weight: ${({ theme }) => theme.fontWeight.normal};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
    /* Enhanced texture pattern for black and white theme */
    background-image: 
      radial-gradient(circle at 1px 1px, rgba(0,0,0,0.05) 1px, transparent 0),
      linear-gradient(45deg, transparent 49%, rgba(0,0,0,0.02) 50%, transparent 51%);
    background-size: 24px 24px, 48px 48px;
  }

  /* Improved heading styles with better hierarchy */
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Playfair Display', serif;
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    line-height: 1.2;
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.text};
    letter-spacing: -0.02em;
    /* Added elegant text shadow for better contrast */
    text-shadow: 0 1px 2px rgba(0,0,0,0.1);
  }

  h1 {
    font-size: ${({ theme }) => theme.fontSize["5xl"]};
    font-weight: ${({ theme }) => theme.fontWeight.bold};
    
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
      font-size: ${({ theme }) => theme.fontSize["4xl"]};
    }
  }

  h2 {
    font-size: ${({ theme }) => theme.fontSize["4xl"]};
    font-weight: ${({ theme }) => theme.fontWeight.bold};
    /* Added decorative underline for section headers */
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 50%;
      transform: translateX(-50%);
      width: 60px;
      height: 3px;
      background: ${({ theme }) => theme.colors.text};
      border-radius: 2px;
    }
    
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
      font-size: ${({ theme }) => theme.fontSize["3xl"]};
    }
  }

  h3 {
    font-size: ${({ theme }) => theme.fontSize["3xl"]};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
      font-size: ${({ theme }) => theme.fontSize["2xl"]};
    }
  }

  h4 {
    font-size: ${({ theme }) => theme.fontSize["2xl"]};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
  }

  h5 {
    font-size: ${({ theme }) => theme.fontSize.xl};
    font-weight: ${({ theme }) => theme.fontWeight.medium};
  }

  h6 {
    font-size: ${({ theme }) => theme.fontSize.lg};
    font-weight: ${({ theme }) => theme.fontWeight.medium};
  }

  /* Enhanced paragraph and text styles */
  p {
    margin-bottom: ${({ theme }) => theme.spacing.md};
    font-size: ${({ theme }) => theme.fontSize.base};
    line-height: 1.7;
    color: ${({ theme }) => theme.colors.text};
  }

  /* Enhanced link styles with elegant hover effects */
  a {
    text-decoration: none;
    color: ${({ theme }) => theme.colors.text};
    transition: ${({ theme }) => theme.transitions.normal};
    position: relative;
    
    &:hover {
      color: ${({ theme }) => theme.colors.textMuted};
    }
    
    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 100%;
      height: 1px;
      background-color: ${({ theme }) => theme.colors.text};
      transform: scaleX(0);
      transform-origin: right;
      transition: transform ${({ theme }) => theme.transitions.normal};
    }
    
    &:hover::after {
      transform: scaleX(1);
      transform-origin: left;
    }
    
    &:focus {
      outline: 2px solid ${({ theme }) => theme.colors.text};
      outline-offset: 2px;
      border-radius: ${({ theme }) => theme.borderRadius.sm};
    }
  }

  ul, ol {
    list-style: none;
    padding: 0;
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }

  li {
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    background: none;
    transition: ${({ theme }) => theme.transitions.fast};
    
    &:focus {
      outline: 2px solid ${({ theme }) => theme.colors.primary};
      outline-offset: 2px;
    }
    
    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }

  input, textarea, select {
    font-family: inherit;
    font-size: ${({ theme }) => theme.fontSize.base};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.md};
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
    transition: ${({ theme }) => theme.transitions.fast};
    
    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.primary};
      box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}20;
    }
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 ${({ theme }) => theme.spacing.md};
    
    @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
      padding: 0 ${({ theme }) => theme.spacing.lg};
    }
    
    @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
      padding: 0 ${({ theme }) => theme.spacing.xl};
    }
  }

  .text-center {
    text-align: center;
  }

  .text-muted {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
    
    html {
      scroll-behavior: auto;
    }
  }

  /* Enhanced card styles with contrasting borders */
  .card {
    background: ${({ theme }) => theme.colors.surface};
    border: 2px solid ${({ theme }) => theme.colors.borderDark};
    border-radius: ${({ theme }) => theme.borderRadius.lg};
    padding: ${({ theme }) => theme.spacing.xl};
    transition: all ${({ theme }) => theme.transitions.normal};
    position: relative;
    box-shadow: ${({ theme }) => theme.shadows.md};
    
    /* Double border effect for elegant contrast */
    &::before {
      content: '';
      position: absolute;
      top: 4px;
      left: 4px;
      right: 4px;
      bottom: 4px;
      border: 1px solid ${({ theme }) => theme.colors.border};
      border-radius: ${({ theme }) => theme.borderRadius.md};
      pointer-events: none;
    }
    
    &:hover {
      transform: translateY(-4px);
      box-shadow: ${({ theme }) => theme.shadows.xl}, ${({ theme }) => theme.shadows.darkOnLight};
      border-color: ${({ theme }) => theme.colors.text};
      
      &::before {
        border-color: ${({ theme }) => theme.colors.textMuted};
      }
    }
  }

  /* Enhanced card variant for dark surfaces */
  .card-dark {
    background: ${({ theme }) => theme.colors.surfaceDark};
    border: 2px solid ${({ theme }) => theme.colors.borderLight};
    color: ${({ theme }) => theme.colors.textInverse};
    
    &::before {
      border-color: rgba(255, 255, 255, 0.3);
    }
    
    &:hover {
      box-shadow: ${({ theme }) => theme.shadows.xl}, ${({ theme }) => theme.shadows.lightOnDark};
      border-color: ${({ theme }) => theme.colors.textInverse};
      
      &::before {
        border-color: rgba(255, 255, 255, 0.6);
      }
    }
  }

  .section-divider {
    width: 100%;
    height: 1px;
    background: linear-gradient(to right, transparent, ${({ theme }) => theme.colors.border}, transparent);
    margin: ${({ theme }) => theme.spacing["3xl"]} 0;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 8px;
      height: 8px;
      background: ${({ theme }) => theme.colors.text};
      border: 2px solid ${({ theme }) => theme.colors.background};
      border-radius: 50%;
    }
  }

  /* Enhanced border animation with contrasting colors */
  .elegant-border {
    border: 2px solid ${({ theme }) => theme.colors.borderDark};
    position: relative;
    overflow: hidden;
    
    &::before {
      content: '';
      position: absolute;
      top: -2px;
      left: -100%;
      width: 100%;
      height: calc(100% + 4px);
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent);
      transition: left ${({ theme }) => theme.transitions.slow};
    }
    
    &:hover::before {
      left: 100%;
    }
  }

  .fade-in {
    opacity: 0;
    transform: translateY(20px);
    animation: fadeInUp 0.6s ease-out forwards;
  }
  
  @keyframes fadeInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  ::selection {
    background-color: ${({ theme }) => theme.colors.text};
    color: ${({ theme }) => theme.colors.background};
  }

  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.backgroundAlt};
    border: 1px solid ${({ theme }) => theme.colors.border};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.text};
    border: 1px solid ${({ theme }) => theme.colors.background};
    border-radius: ${({ theme }) => theme.borderRadius.full};
    
    &:hover {
      background: ${({ theme }) => theme.colors.textMuted};
    }
  }
`

export default GlobalStyles
