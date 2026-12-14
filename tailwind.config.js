export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { bg:'#050505', bg2:'#0a0f1c', cyan:'#00D4FF', violet:'#7C3AED', ok:'#00FF88', ink:'#F8FAFC', mute:'#94A3B8' },
    fontFamily: { sans:['Sora','system-ui','sans-serif'], mono:['"JetBrains Mono"','ui-monospace','monospace'] },
    keyframes: { scan:{ '0%':{transform:'translateY(-10%)'}, '100%':{transform:'translateY(110%)'} }, pulseGlow:{ '0%,100%':{boxShadow:'0 0 0 0 rgba(0,212,255,.35)'}, '50%':{boxShadow:'0 0 24px 2px rgba(0,212,255,.35)'} } },
    animation: { scan:'scan 6s linear infinite', glow:'pulseGlow 3s ease-in-out infinite' }
  } }, plugins: []
}
