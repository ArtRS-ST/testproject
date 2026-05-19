import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// ==========================================
// 1. Web Audio Synthesizer (Zero-dependency SFX)
// ==========================================
const playSound = (type) => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    if (type === 'scan') {
      // Sonic/radar scan sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(120, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 2.0);

      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 2.0);
    } else if (type === 'pop') {
      // Cute bubble pop sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.12);
    } else if (type === 'vacuum') {
      // Sucking whoosh noise
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.4);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(ctx.currentTime);
      noise.stop(ctx.currentTime + 0.4);
    } else if (type === 'victory') {
      // Shimmering major arpeggio level-up
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C4, E4, G4, C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.07);

        gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.07);
        gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + idx * 0.07 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.07 + 0.25);

        osc.start(ctx.currentTime + idx * 0.07);
        osc.stop(ctx.currentTime + idx * 0.07 + 0.25);
      });
    } else if (type === 'beep') {
      // Simple UI click beep
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.08);
    }
  } catch (e) {
    console.error('Audio synthesizer error:', e);
  }
};

// ==========================================
// 2. Custom Animated SVG Vector Monsters
// ==========================================
const MonsterIcon = ({ type, size = 60, id }) => {
  const animations = {
    toy: 'monster-pinky',
    sock: 'monster-slime',
    book: 'monster-bluey',
    trash: 'monster-garby',
    other: 'monster-yellow'
  };

  const className = animations[type] || 'monster-pinky';

  switch (type) {
    case 'toy':
      // Red/Pink spiky cute toy monster
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={`monster-svg ${className}`}>
          <defs>
            <radialGradient id={`pinky-grad-${id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff758c" />
              <stop offset="100%" stopColor="#ff4770" />
            </radialGradient>
          </defs>
          {/* Spikes */}
          <polygon points="50,5 35,25 65,25" fill="#e74c3c" />
          <polygon points="15,40 30,50 20,65" fill="#e74c3c" />
          <polygon points="85,40 70,50 80,65" fill="#e74c3c" />
          {/* Main Body */}
          <circle cx="50" cy="55" r="35" fill={`url(#pinky-grad-${id})`} filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))" />
          {/* Cyclops Eye */}
          <circle cx="50" cy="45" r="14" fill="white" />
          <circle cx="50" cy="45" r="7" fill="#00d2ff" />
          <circle cx="51" cy="43" r="3" fill="white" /> {/* Reflection */}
          {/* Mouth & Teeth */}
          <path d="M 38 65 Q 50 78 62 65" fill="none" stroke="#2c3e50" strokeWidth="4" strokeLinecap="round" />
          <polygon points="45,65 48,70 51,65" fill="white" />
          <polygon points="55,65 52,70 49,65" fill="white" />
          {/* Tiny Hands */}
          <circle cx="20" cy="58" r="6" fill="#ff758c" />
          <circle cx="80" cy="58" r="6" fill="#ff758c" />
        </svg>
      );

    case 'sock':
      // Green melting slime sock monster
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={`monster-svg ${className}`}>
          <defs>
            <linearGradient id={`slime-grad-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a8ff78" />
              <stop offset="100%" stopColor="#78e08f" />
            </linearGradient>
          </defs>
          {/* Sock shape / slimy pool */}
          <path d="M 30 75 Q 30 25 50 20 Q 70 15 70 35 Q 70 50 80 65 Q 85 75 75 80 Q 40 85 30 75" fill={`url(#slime-grad-${id})`} filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))" />
          <ellipse cx="50" cy="80" rx="35" ry="10" fill="#78e08f" opacity="0.6" />
          {/* Sleepy Eyes */}
          <circle cx="48" cy="35" r="8" fill="white" />
          <line x1="43" y1="35" x2="53" y2="35" stroke="#2c3e50" strokeWidth="3" strokeLinecap="round" />
          <circle cx="64" cy="35" r="8" fill="white" />
          <line x1="59" y1="35" x2="69" y2="35" stroke="#2c3e50" strokeWidth="3" strokeLinecap="round" />
          {/* Drool */}
          <path d="M 55 50 Q 55 62 58 62 Q 60 62 60 50 Z" fill="#7ed6df" />
          <path d="M 45 48 Q 55 55 65 48" fill="none" stroke="#2c3e50" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'book':
      // Blue origami flat paper/book monster
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={`monster-svg ${className}`}>
          <defs>
            <linearGradient id={`blue-grad-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#70a1ff" />
              <stop offset="100%" stopColor="#1e90ff" />
            </linearGradient>
          </defs>
          {/* Folded paper base */}
          <rect x="20" y="20" width="60" height="60" rx="8" fill={`url(#blue-grad-${id})`} filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))" />
          <line x1="50" y1="20" x2="50" y2="80" stroke="#1078e6" strokeWidth="2" strokeDasharray="3,3" />
          {/* Nerd Glasses */}
          <rect x="25" y="32" width="22" height="18" rx="4" fill="none" stroke="#2f3542" strokeWidth="4" />
          <rect x="53" y="32" width="22" height="18" rx="4" fill="none" stroke="#2f3542" strokeWidth="4" />
          <line x1="47" y1="40" x2="53" y2="40" stroke="#2f3542" strokeWidth="4" />
          {/* Eyes behind glasses */}
          <circle cx="36" cy="41" r="5" fill="#2f3542" />
          <circle cx="38" cy="39" r="1.5" fill="white" />
          <circle cx="64" cy="41" r="5" fill="#2f3542" />
          <circle cx="66" cy="39" r="1.5" fill="white" />
          {/* Smiling Mouth */}
          <path d="M 40 60 Q 50 72 60 60 Z" fill="#ff4757" stroke="#2f3542" strokeWidth="2" />
          <rect x="47" y="60" width="6" height="3" fill="white" />
        </svg>
      );

    case 'trash':
      // Purple fluffy fuzzy dust monster
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={`monster-svg ${className}`}>
          <defs>
            <radialGradient id={`fluff-grad-${id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#d87093" />
              <stop offset="100%" stopColor="#8a2be2" />
            </radialGradient>
          </defs>
          {/* Fluffy arms/spikes extending around */}
          <path d="M 50 15 L 30 25 L 15 45 L 20 65 L 40 85 L 60 85 L 80 65 L 85 45 L 70 25 Z" fill={`url(#fluff-grad-${id})`} filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))" />
          <path d="M 50 20 L 35 32 L 25 48 L 28 62 L 45 78 L 55 78 L 75 62 L 78 48 L 65 32 Z" fill="#8a2be2" opacity="0.8" />
          {/* Antennas */}
          <line x1="40" y1="20" x2="30" y2="5" stroke="#8a2be2" strokeWidth="3" strokeLinecap="round" />
          <circle cx="30" cy="5" r="4" fill="#f1c40f" />
          <line x1="60" y1="20" x2="70" y2="5" stroke="#8a2be2" strokeWidth="3" strokeLinecap="round" />
          <circle cx="70" cy="5" r="4" fill="#f1c40f" />
          {/* Confused Eyes */}
          <circle cx="42" cy="42" r="8" fill="white" />
          <circle cx="42" cy="42" r="4" fill="#333" />
          <circle cx="58" cy="42" r="10" fill="white" />
          <circle cx="58" cy="42" r="5" fill="#333" />
          {/* Squiggly mouth */}
          <path d="M 42 62 Q 47 58 50 62 T 58 62" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
          {/* Tiny orange shoes */}
          <ellipse cx="40" cy="88" rx="8" ry="4" fill="#e67e22" />
          <ellipse cx="60" cy="88" rx="8" ry="4" fill="#e67e22" />
        </svg>
      );

    default: // 'other'
      // Yellow spiky energetic puff
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={`monster-svg ${className}`}>
          <defs>
            <radialGradient id={`star-grad-${id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f39c12" />
              <stop offset="100%" stopColor="#f1c40f" />
            </radialGradient>
          </defs>
          {/* Spiky star body */}
          <path d="M 50 10 L 60 30 L 82 25 L 72 45 L 90 60 L 68 68 L 70 90 L 50 78 L 30 90 L 32 68 L 10 60 L 28 45 L 18 25 L 40 30 Z" fill={`url(#star-grad-${id})`} filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))" />
          {/* Huge anime eye */}
          <circle cx="50" cy="48" r="16" fill="white" />
          <circle cx="50" cy="48" r="10" fill="#9b59b6" />
          <circle cx="50" cy="48" r="6" fill="black" />
          <circle cx="54" cy="44" r="3" fill="white" />
          <circle cx="46" cy="51" r="1.5" fill="white" />
          {/* Funny Tongue Out */}
          <path d="M 45 66 Q 50 76 55 66" fill="none" stroke="#2c3e50" strokeWidth="3" />
          <path d="M 47 68 Q 50 78 52 68 Z" fill="#ff4757" />
        </svg>
      );
  }
};

// ==========================================
// 3. Playful Character Avatar (Sparky)
// ==========================================
const SparkyIcon = ({ className, size = 120 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
      <defs>
        <radialGradient id="sparkyGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#92effd" />
          <stop offset="100%" stopColor="#4e65ff" />
        </radialGradient>
      </defs>
      {/* Floating Sparky Body */}
      <rect x="25" y="25" width="70" height="70" rx="35" fill="url(#sparkyGrad)" filter="drop-shadow(0 8px 16px rgba(78, 101, 255, 0.4))" />
      {/* Floating Crown / Antennas */}
      <polygon points="60,5 50,22 70,22" fill="#ff6b8b" />
      <circle cx="60" cy="5" r="4.5" fill="#fff" />
      {/* Big joyful eyes */}
      <circle cx="45" cy="55" r="8" fill="white" />
      <circle cx="45" cy="55" r="4" fill="#1e272e" />
      <circle cx="47" cy="53" r="1.5" fill="white" />

      <circle cx="75" cy="55" r="8" fill="white" />
      <circle cx="75" cy="55" r="4" fill="#1e272e" />
      <circle cx="77" cy="53" r="1.5" fill="white" />
      {/* Blushing cheeks */}
      <ellipse cx="37" cy="65" rx="5" ry="3" fill="#ff7675" opacity="0.6" />
      <ellipse cx="83" cy="65" rx="5" ry="3" fill="#ff7675" opacity="0.6" />
      {/* Joyful mouth */}
      <path d="M 54 68 Q 60 76 66 68 Z" fill="#ff7675" stroke="#1e272e" strokeWidth="2.5" />
      {/* Glowing cute wings */}
      <ellipse cx="18" cy="60" rx="10" ry="16" fill="#fff" opacity="0.75" transform="rotate(-15 18 60)" />
      <ellipse cx="102" cy="60" rx="10" ry="16" fill="#fff" opacity="0.75" transform="rotate(15 102 60)" />
    </svg>
  );
};

// ==========================================
// 4. Built-in Playroom SVG Illustrations (For Demo Mode)
// ==========================================
// ==========================================
// 4. Playroom SVG Vector Illustration Component
// ==========================================
const PlayroomIllustration = ({ clean = false, activeMonsters = [] }) => {
  const hasToy = activeMonsters.some(m => m.type === 'toy');
  const hasSock = activeMonsters.some(m => m.type === 'sock');
  const hasBook = activeMonsters.some(m => m.type === 'book');
  const hasTrash = activeMonsters.some(m => m.type === 'trash' || m.type === 'other');

  const showToy = !clean && (activeMonsters.length === 0 || hasToy);
  const showSock = !clean && (activeMonsters.length === 0 || hasSock);
  const showBook = !clean && (activeMonsters.length === 0 || hasBook);
  const showTrash = !clean && (activeMonsters.length === 0 || hasTrash);

  return (
    <svg viewBox="0 0 800 500" className="room-image" style={{ background: '#dfe4ea' }}>
      {/* Wall & Floor Background */}
      <rect x="0" y="0" width="800" height="280" fill="#f5f6fa" /> {/* Wall */}
      <rect x="0" y="280" width="800" height="220" fill="#70a1ff" /> {/* Blue Floor Carpet */}
      <polygon points="0,280 800,280 800,295 0,295" fill="#f1f2f6" opacity="0.7" /> {/* Wall Trim */}

      {/* Playroom Window */}
      <rect x="300" y="30" width="200" height="120" rx="8" fill="#a8ff78" opacity="0.3" stroke="#fff" strokeWidth="6" />
      <line x1="400" y1="30" x2="400" y2="150" stroke="#fff" strokeWidth="4" />
      <line x1="300" y1="90" x2="500" y2="90" stroke="#fff" strokeWidth="4" />
      {/* Cute yellow sun through window */}
      <circle cx="430" cy="60" r="14" fill="#f1c40f" opacity="0.8" />
      {/* Soft clouds through window */}
      <ellipse cx="350" cy="70" rx="16" ry="10" fill="#fff" opacity="0.9" />
      <ellipse cx="362" cy="70" rx="12" ry="8" fill="#fff" opacity="0.9" />

      {/* Bookshelf on the Right */}
      <rect x="620" y="80" width="130" height="260" rx="4" fill="#d2996c" stroke="#b07b50" strokeWidth="3" />
      {/* Shelves */}
      <line x1="620" y1="160" x2="750" y2="160" stroke="#b07b50" strokeWidth="4" />
      <line x1="620" y1="250" x2="750" y2="250" stroke="#b07b50" strokeWidth="4" />
      {/* Shelf books */}
      <rect x="635" y="105" width="20" height="55" fill="#ff6b8b" rx="2" />
      <rect x="658" y="115" width="18" height="45" fill="#2ecc71" rx="2" />

      {clean ? (
        // CLEAN MODE: Book is neatly organized on the shelf!
        <rect x="679" y="110" width="22" height="50" fill="#4e65ff" rx="2" transform="rotate(0 679 110)" />
      ) : null}

      {/* Toy Box on the Left */}
      <rect x="50" y="200" width="160" height="110" rx="6" fill="#eccc68" stroke="#ffa502" strokeWidth="4" />
      <rect x="40" y="190" width="180" height="15" rx="3" fill="#ffa502" />
      {/* Cute face on Toy Box */}
      <circle cx="100" cy="250" r="4.5" fill="#333" />
      <circle cx="160" cy="250" r="4.5" fill="#333" />
      <path d="M 124 260 Q 130 266 136 260" fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" />

      {clean ? (
        // CLEAN MODE: Blocks are stacked neatly inside/on the toy chest!
        <>
          <rect x="90" y="160" width="30" height="30" fill="#ff4757" rx="3" />
          <rect x="130" y="150" width="40" height="40" fill="#1e90ff" rx="3" />
        </>
      ) : null}

      {/* Scattered Messy Items (ONLY if they are not cleaned yet) */}
      {showToy && (
        /* Toy 1: Scattered bricks/blocks on the floor */
        <g transform="translate(220, 360)">
          <rect x="0" y="0" width="55" height="35" rx="4" fill="#ff4757" stroke="#2c3e50" strokeWidth="2.5" />
          <circle cx="15" cy="10" r="4" fill="#ff7675" />
          <circle cx="40" cy="10" r="4" fill="#ff7675" />
          <circle cx="15" cy="25" r="4" fill="#ff7675" />
          <circle cx="40" cy="25" r="4" fill="#ff7675" />
        </g>
      )}

      {showSock && (
        /* Sock 2: Messy Sock on carpet */
        <g transform="translate(420, 310)">
          <path d="M 0 10 Q 10 -5 25 5 C 35 15 28 35 10 38 Q -5 40 -8 28 Z" fill="#2ecc71" stroke="#2c3e50" strokeWidth="2.5" />
          <line x1="2" y1="12" x2="16" y2="25" stroke="white" strokeWidth="3.5" />
          <line x1="8" y1="6" x2="24" y2="20" stroke="white" strokeWidth="3.5" />
        </g>
      )}

      {showBook && (
        /* Book 3: Open/crumpled book on floor */
        <g transform="translate(590, 320) rotate(-15)">
          <rect x="0" y="0" width="65" height="45" rx="4" fill="#1e90ff" stroke="#2c3e50" strokeWidth="2.5" />
          <rect x="5" y="5" width="26" height="35" fill="white" />
          <rect x="34" y="5" width="26" height="35" fill="white" />
          <line x1="8" y1="12" x2="22" y2="12" stroke="#ccc" strokeWidth="2" />
          <line x1="8" y1="20" x2="22" y2="20" stroke="#ccc" strokeWidth="2" />
          <line x1="38" y1="12" x2="52" y2="12" stroke="#ccc" strokeWidth="2" />
          <line x1="38" y1="20" x2="52" y2="20" stroke="#ccc" strokeWidth="2" />
        </g>
      )}

      {showTrash && (
        /* Trash 4: Candy Wrapper */
        <g transform="translate(640, 240) rotate(20)">
          <polygon points="10,5 0,22 10,40" fill="#ffa502" stroke="#2c3e50" strokeWidth="2.5" />
          <polygon points="40,5 50,22 40,40" fill="#ffa502" stroke="#2c3e50" strokeWidth="2.5" />
          <rect x="8" y="10" width="34" height="20" rx="3" fill="#ff7f50" stroke="#2c3e50" strokeWidth="2.5" />
          <circle cx="25" cy="20" r="5" fill="#f1c40f" />
        </g>
      )}

      {clean && (
        // CLEAN MODE: Decorative empty carpet lines
        <path d="M 280 400 Q 400 410 520 400" fill="none" stroke="#e8f0fe" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      )}
    </svg>
  );
};

// ==========================================
// 5. Main Component App
// ==========================================
function App() {
  // Theme & API Key
  const [theme, setTheme] = useState('light');
  const [apiKey, setApiKey] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [apiInput, setApiInput] = useState('');

  // Game States
  const [gameMode, setGameMode] = useState('demo'); // 'demo' | 'real'
  const [gameStage, setGameStage] = useState('welcome'); // 'welcome' | 'upload_messy' | 'scanning_messy' | 'battle' | 'upload_clean' | 'scanning_clean' | 'victory'

  // Game assets / variables
  const [messyImage, setMessyImage] = useState(null);
  const [cleanImage, setCleanImage] = useState(null);
  const [monsters, setMonsters] = useState([]);
  const [activeSpeechMonsterId, setActiveSpeechMonsterId] = useState(null);
  const [absorbingMonsters, setAbsorbingMonsters] = useState([]);
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [aiFeedback, setAiFeedback] = useState('');

  // Confetti particles
  const [confetti, setConfetti] = useState([]);

  // Audio state
  const [isMuted, setIsMuted] = useState(false);

  // File Inputs references
  const messyFileRef = useRef(null);
  const cleanFileRef = useRef(null);

  // ------------------------------------------
  // Initialization & Theme loading
  // ------------------------------------------
  useEffect(() => {
    // Load Saved Gemini API key
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
      setApiKey(savedKey);
      setApiInput(savedKey.replace(/./g, '*').substring(0, 15) + '...');
    } else {
      setIsSettingsOpen(true); // Open settings by default if key is not found
    }

    // Load Theme
    const savedTheme = localStorage.getItem('app_theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-theme');
    }
  }, []);

  // ------------------------------------------
  // Audio trigger wrapper
  // ------------------------------------------
  const triggerSound = (type) => {
    if (!isMuted) playSound(type);
  };

  // ------------------------------------------
  // Theme Toggler
  // ------------------------------------------
  const toggleTheme = () => {
    triggerSound('beep');
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('app_theme', newTheme);
    if (newTheme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  };

  // ------------------------------------------
  // API Key operations
  // ------------------------------------------
  const handleSaveKey = () => {
    triggerSound('pop');
    if (!apiInput.trim()) {
      alert('API Key를 입력해주세요!');
      return;
    }

    // Check if input is placeholder stars
    if (apiInput.includes('***') && apiKey) {
      alert('이미 저장된 API Key가 있습니다.');
      return;
    }

    localStorage.setItem('gemini_api_key', apiInput.trim());
    setApiKey(apiInput.trim());
    alert('Gemini API Key가 안전하게 저장되었습니다!');
    setIsSettingsOpen(false);
  };

  const handleResetKey = () => {
    triggerSound('beep');
    if (window.confirm('저장된 API Key를 삭제하시겠습니까?')) {
      localStorage.removeItem('gemini_api_key');
      setApiKey('');
      setApiInput('');
      setIsSettingsOpen(true);
    }
  };

  // ------------------------------------------
  // Image Conversions (Base64)
  // ------------------------------------------
  const processImageFile = (file, callback) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      callback(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // ------------------------------------------
  // AI Calling - Unified Self-Retrying Gemini API Client
  // ------------------------------------------
  const callGeminiAPI = async (payload) => {
    const endpoints = [
      { name: "v1beta/gemini-2.5-flash", url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}` },
      { name: "v1/gemini-2.5-flash", url: `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}` },
      { name: "v1beta/gemini-2.0-flash", url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}` },
      { name: "v1/gemini-2.0-flash", url: `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=${apiKey}` },
      { name: "v1beta/gemini-1.5-flash", url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}` },
      { name: "v1/gemini-1.5-flash", url: `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}` },
      { name: "v1beta/gemini-2.5-pro", url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${apiKey}` },
      { name: "v1/gemini-2.5-pro", url: `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-pro:generateContent?key=${apiKey}` }
    ];

    const errors = [];
    for (const ep of endpoints) {
      try {
        console.log(`Trying Gemini API endpoint: ${ep.name}`);
        const response = await fetch(ep.url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          const data = await response.json();
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            // Clean up any markdown code block wrap (e.g. ```json ... ```)
            let cleaned = text.trim();
            if (cleaned.startsWith("```json")) {
              cleaned = cleaned.substring(7);
            } else if (cleaned.startsWith("```")) {
              cleaned = cleaned.substring(3);
            }
            if (cleaned.endsWith("```")) {
              cleaned = cleaned.substring(0, cleaned.length - 3);
            }
            cleaned = cleaned.trim();
            return JSON.parse(cleaned);
          }
        } else {
          const errorBody = await response.json().catch(() => ({}));
          console.warn(`Endpoint failed: ${ep.name}`, errorBody);
          const msg = errorBody.error?.message || `HTTP ${response.status}`;
          errors.push(`${ep.name} 에러: ${msg}`);
        }
      } catch (e) {
        console.warn(`Endpoint error: ${ep.name}`, e);
        errors.push(`${ep.name} 실패: ${e.message}`);
      }
    }

    // Check if there is an API Key invalid error in the collected logs
    const isKeyInvalid = errors.some(err => err.toLowerCase().includes("key not valid") || err.toLowerCase().includes("invalid"));
    let finalErrorMessage = "모든 Gemini API 엔드포인트 호출에 실패했습니다.\n\n[상세 오류 로그]:\n" + errors.map(e => `• ${e}`).join("\n");
    if (isKeyInvalid) {
      finalErrorMessage += "\n\n⚠️ 중요: 입력하신 Gemini API Key가 유효하지 않거나 활성화되지 않았습니다. Google AI Studio에서 발급받은 'AIzaSy...' 형태의 키가 맞는지 확인해 주세요!";
    }

    throw new Error(finalErrorMessage);
  };

  // ------------------------------------------
  // AI Calling - Gemini Messy Room Analysis
  // ------------------------------------------
  const analyzeMessyRoomWithGemini = async (base64Data) => {
    const base64Str = base64Data.split(',')[1] || base64Data;

    const payload = {
      contents: [
        {
          parts: [
            {
              text: `너는 어린아이들의 눈높이에서 정리정돈을 칭찬하고 교육하는 친절한 AI 게임 마스터야. 
방 사진을 보고 바닥에 널브러져 있어서 '정리정돈이 필요한 물건'(예: 장난감, 동화책, 양말, 빈 과자봉지/쓰레기 등)들의 정확한 위치와 크기를 분석해줘.

반드시 다음의 JSON 구조로만 정확하게 응답해줘. 다른 텍스트나 Markdown 기호(예: \`\`\`json 등)는 절대 쓰지 말고 오직 아래 스키마를 따르는 순수 JSON 객체 데이터만 리턴해줘:
{
  "monsters": [
    {
      "id": 1,
      "name": "장난감 소방차",
      "x": 35.5,
      "y": 62.0,
      "size": 15,
      "type": "toy",
      "description": "바닥에 굴러다니는 장난감 소방차"
    }
  ]
}

주의사항:
1. x, y 좌표는 이미지 좌측 상단이 (0,0), 우측 하단이 (100,100) 기준인 퍼센트 비율(0~100)로 표시해줘.
2. size는 물건의 상대적 크기 비율(5~20)로 적어줘.
3. type은 반드시 'toy'(장난감), 'book'(책), 'sock'(양말), 'trash'(쓰레기), 'other'(기타 어지러운 물건) 중 하나로 분류해줘.
4. 분석 결과 정리할 물건이 없다면 "monsters" 배열을 빈 상태([])로 보내줘.`
            },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Str
              }
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.4,
      }
    };

    const content = await callGeminiAPI(payload);
    return content.monsters || [];
  };

  // ------------------------------------------
  // AI Calling - Gemini Clean Room Verification
  // ------------------------------------------
  const verifyCleanRoomWithGemini = async (base64Data) => {
    const base64Str = base64Data.split(',')[1] || base64Data;
    const monstersSummary = monsters.map(m => `${m.name} (위치: x=${m.x}%, y=${m.y}%)`).join(', ');

    const payload = {
      contents: [
        {
          parts: [
            {
              text: `너는 아이들의 정리정돈 습관을 기르는 귀엽고 다정한 AI 게임 동료 캐릭터야.
이전 사진에서 어질러져 있던 물건들의 목록은 다음과 같습니다: [${monstersSummary}].
이 새로운 사진은 아이가 이 물건들을 치우고 깨끗하게 정리정돈한 후의 방 사진입니다.

사진을 꼼꼼하게 분석한 후 다음 기준에 맞춰 JSON 객체로만 응답해줘. 다른 텍스트나 Markdown 기호는 절대 쓰지 말고 오직 아래 스키마를 따르는 순수 JSON 객체 데이터만 리턴해줘:
{
  "cleaned": true 또는 false,
  "remaining_monsters": [
    // 만약 아직 치워지지 않고 사진에 남아있는 물건이 있다면, 그 물건의 id 번호를 배열에 넣어줘. 다 치웠다면 빈 배열 []
  ],
  "feedback": "아이의 노력과 정리 결과를 칭찬해주는 신나고 애정 넘치는 칭찬 한마디 (친절한 한국어로 2문장 이내)"
}

주의:
- 아이가 대부분의 물건들을 깨끗이 치웠다면 cleaned를 true로 판단해주고 칭찬을 폭발적으로 해줘!
- 피드백(feedback)은 아이에게 대화하듯 반말(예: "와~ 우리 OO이가 소방차랑 양말을 정말 멋지게 치웠구나! 진짜 정리대장이야!")로 작성해주면 훨씬 친근해서 좋습니다.`
            },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Str
              }
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.4,
      }
    };

    return await callGeminiAPI(payload);
  };

  // ------------------------------------------
  // Game Actions - Stage Transitions & Scan
  // ------------------------------------------
  const startNewGame = (mode) => {
    triggerSound('pop');
    setGameMode(mode);
    setErrorMessage('');
    setScore(0);
    setMonsters([]);
    setMessyImage(null);
    setCleanImage(null);
    setAiFeedback('');
    setAbsorbingMonsters([]);

    if (mode === 'real' && !apiKey) {
      alert('Gemini API Key를 먼저 설정 창에 등록해주세요! 등록하지 않으면 Demo Mode로 시작됩니다.');
      setIsSettingsOpen(true);
      return;
    }

    setGameStage('upload_messy');
  };

  const handleMessyPhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    triggerSound('beep');
    setErrorMessage('');
    processImageFile(file, (base64) => {
      setMessyImage(base64);
      triggerMessyScan(base64);
    });
  };

  const startWithSampleIllustration = () => {
    triggerSound('beep');
    setErrorMessage('');
    // Use true to indicate vector room mode
    setMessyImage('vector_illustration_room');
    triggerMessyScan('vector_illustration_room');
  };

  const triggerMessyScan = (imageData) => {
    setGameStage('scanning_messy');
    triggerSound('scan');

    // Scanning simulation time
    setTimeout(async () => {
      try {
        if (gameMode === 'demo' || imageData === 'vector_illustration_room') {
          // Simulated monsters for Demo/Illustration flow
          const simulatedMonsters = [
            { id: 1, name: "바닥에 흩어진 빨간 블록 장난감", x: 28.5, y: 76.5, size: 14, type: "toy", description: "놀다 방치된 거대 레고 블록" },
            { id: 2, name: "방치된 꼬질꼬질 양말", x: 44.5, y: 64.5, size: 12, type: "sock", description: "냄새나는 초록 줄무늬 양말" },
            { id: 3, name: "다 읽고 펼쳐진 파란 동화책", x: 63.5, y: 70.5, size: 15, type: "book", description: "바닥에 쓰러진 마법의 나라 동화책" },
            { id: 4, name: "바닥에 버려진 젤리 과자 껍데기", x: 67.5, y: 52.5, size: 10, type: "trash", description: "소파 밑에 숨어있는 달콤한 젤리 봉지" }
          ];
          setMonsters(simulatedMonsters);
          triggerSound('victory');
        } else {
          // Real AI Call (Gemini)
          const parsedMonsters = await analyzeMessyRoomWithGemini(imageData);
          if (parsedMonsters.length === 0) {
            setErrorMessage('정리정돈할 물건을 찾지 못했어요! 다른 사진을 올려주거나, Sample 모드로 테스트해보세요.');
            setGameStage('upload_messy');
            return;
          }
          setMonsters(parsedMonsters);
          triggerSound('victory');
        }
        setGameStage('battle');
      } catch (err) {
        console.error(err);
        setErrorMessage(err.message || '방 사진 분석에 실패했습니다. API Key와 네트워크 상태를 확인해주세요.');
        setGameStage('upload_messy');
      }
    }, 3000);
  };

  // Click single monster interaction
  const handleMonsterClick = (monster) => {
    triggerSound('pop');
    setActiveSpeechMonsterId(monster.id === activeSpeechMonsterId ? null : monster.id);
  };

  // Sucking effect - manual click to clean (extra interaction option)
  const absorbSingleMonster = (id) => {
    triggerSound('vacuum');
    setAbsorbingMonsters(prev => [...prev, id]);
    setTimeout(() => {
      setMonsters(prev => prev.filter(m => m.id !== id));
      setAbsorbingMonsters(prev => prev.filter(mid => mid !== id));
      setScore(prev => prev + 25);
    }, 700);
  };

  // Clean room validation upload
  const handleCleanPhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    triggerSound('beep');
    setErrorMessage('');
    processImageFile(file, (base64) => {
      setCleanImage(base64);
      triggerCleanScan(base64);
    });
  };

  const startCleanIllustrationVerification = () => {
    triggerSound('beep');
    setErrorMessage('');
    setCleanImage('vector_illustration_room_clean');
    triggerCleanScan('vector_illustration_room_clean');
  };

  const triggerCleanScan = (imageData) => {
    setGameStage('scanning_clean');
    triggerSound('scan');

    setTimeout(async () => {
      try {
        if (gameMode === 'demo' || imageData === 'vector_illustration_room_clean') {
          // Demo Victory Sequence
          setScore(100);
          setAiFeedback("와! 어질러져 있던 레고 블록, 줄무늬 양말, 동화책을 모두 상자와 책장에 예쁘게 정리했구나! 우리 어린이가 최고 멋진 청소 영웅이야! 100점 만점에 100점! 👾✨");
          triggerConfettiBurst();
          triggerSound('victory');
          setGameStage('victory');
        } else {
          // Real Gemini verification call
          const result = await verifyCleanRoomWithGemini(imageData);

          if (result.cleaned) {
            setScore(100);
            setMonsters([]);
            setAiFeedback(result.feedback || "우와! 정말 방이 번쩍번쩍 빛나게 정리되었어! 어질러진 괴물들이 모두 도망갔네! 참 잘했어요! 👾💖");
            triggerConfettiBurst();
            triggerSound('victory');
            setGameStage('victory');
          } else {
            // Some monsters still remain
            const remainingCount = result.remaining_monsters.length;
            if (remainingCount > 0) {
              setMonsters(prev => prev.filter(m => result.remaining_monsters.includes(m.id)));
              alert(`아직 정리할 물건이 ${remainingCount}개 남아있어! Sparky가 알려주는 위치를 다시 잘 확인하고 다 치운 후 사진을 올려줘!`);
            } else {
              alert('아직 방에 정리할 곳이 눈에 띄는 것 같아요! 다시 확인해 볼까요?');
            }
            setGameStage('battle');
          }
        }
      } catch (err) {
        console.error(err);
        setErrorMessage(err.message || '청소 확인 분석에 실패했습니다. 다시 시도해 주세요.');
        setGameStage('battle');
      }
    }, 3000);
  };

  // Skip / Auto-Complete Cleaning (Simulate via button for easy testing)
  const handleSimulateCleanComplete = () => {
    triggerSound('vacuum');
    // Start sucking all remaining monsters at once
    const allIds = monsters.map(m => m.id);
    setAbsorbingMonsters(allIds);

    setTimeout(() => {
      setScore(100);
      setMonsters([]);
      setAbsorbingMonsters([]);
      setAiFeedback("대단해! 방바닥에 있던 먼지 괴물들을 모두 물리쳤어! 방이 깨끗하니까 기분도 정말 좋다! 다음에도 또 정리 영웅이 되어줘! 💫👾");
      triggerConfettiBurst();
      triggerSound('victory');
      setGameStage('victory');
    }, 800);
  };

  // Confetti particles generator
  const triggerConfettiBurst = () => {
    const pieces = [];
    const colors = ['#ff6b8b', '#ff8e53', '#4e65ff', '#92effd', '#2ecc71', '#f1c40f', '#9b59b6'];
    for (let i = 0; i < 80; i++) {
      pieces.push({
        id: i,
        color: colors[Math.floor(Math.random() * colors.length)],
        left: Math.random() * 100, // percentage
        delay: Math.random() * 1.5, // seconds
        size: Math.random() * 8 + 6,
        rotate: Math.random() * 360
      });
    }
    setConfetti(pieces);
  };

  const getMonsterSpeechBubble = (monster) => {
    const dialogs = {
      toy: ["으악! 장난감 위에 숨어있었지롱!", "나랑 또 블록놀이 할래?", "정리함 상자에 가기 싫어어어!", "날 잡으면 25점 뺏긴다구!"],
      sock: ["양말 냄새 꼬소하다~ 흐흐", "바닥이 너무 푹신하고 조아~", "빨래통에 넣지 말아줘!", "흐물흐물~ 난 냄새 괴물!"],
      book: ["책 속에 재밌는 이야기가 많아!", "날 책꽂이에 예쁘게 꽂아줄래?", "펼쳐져 누우니 너무 시원하다!", "지식을 먹고 자란 공부 괴물!"],
      trash: ["히히 바스락바스락! 쓰레기 최고!", "쓰레기통에 가면 난 사라져..", "여기에 젤리가 묻어있어!", "달콤한 과자 냄새가 좋아~"],
      other: ["방 구석구석이 내 놀이터야!", "난 어디든 갈 수 있지!", "이 물건도 어지럽혀주겠어!", "청소하면 나 도망가야 해!"]
    };
    const list = dialogs[monster.type] || dialogs.other;
    return list[monster.id % list.length];
  };

  return (
    <div className="app-container">
      {/* Theme and Mute Toggles */}
      <button className="theme-toggle" onClick={toggleTheme} title="다크모드 토글">
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      {/* Header */}
      <header className="game-header">
        <div className="game-logo">
          👾 AI 먼지 몬스터 잡기!
        </div>
        <p className="game-subtitle">
          방 사진을 찍으면 AI가 어질러진 곳에 숨어있는 **귀여운 먼지 몬스터**를 찾아줍니다!
          깨끗하게 치우고 다시 사진을 찍어 몬스터를 물리치세요!
        </p>
      </header>

      {/* 1. API KEY SETTINGS PANEL (Accordion style) */}
      <div className={`settings-panel ${isSettingsOpen ? 'open' : ''}`}>
        <div className="settings-header" onClick={() => setIsSettingsOpen(!isSettingsOpen)}>
          <div className="settings-title">
            ⚙️ {apiKey ? 'AI 레이더 활성화 완료 (설정)' : 'Gemini API Key 설정 (필수)'}
          </div>
          <div className={`key-status ${apiKey ? 'saved' : 'empty'}`}>
            {apiKey ? '🟢 AI 모드 준비 완료' : '🟡 Demo 전용 모드'}
          </div>
        </div>

        {isSettingsOpen && (
          <div className="settings-content">
            <p style={{ fontSize: '0.85rem', color: '#666', lineHeight: 1.4 }}>
              * 방 분석에 사용되는 Google Gemini API Key를 입력해주세요. 입력값은 서버에 절대 저장되지 않고,
              오직 본 브라우저(LocalStorage)에서 로컬 API 호출용으로만 사용되므로 안심하셔도 됩니다.
            </p>
            <div className="api-input-wrapper">
              <input
                type="text"
                placeholder="AIzaSy..."
                className="api-input"
                value={apiInput}
                onChange={(e) => setApiInput(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-primary" onClick={handleSaveKey}>저장</button>
                {apiKey && <button className="btn btn-outline" onClick={handleResetKey}>삭제</button>}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Game Interface Card */}
      <main className="game-card">

        {/* Score & Stage HUD */}
        {gameStage !== 'welcome' && (
          <div className="status-board">
            <div className="stage-badge">
              🎯 <span className="stage-text">미션 단계:</span>
              <strong style={{ color: 'var(--color-secondary)' }}>
                {gameStage === 'upload_messy' && '1. 어질러진 방 스캔하기'}
                {gameStage === 'scanning_messy' && '1. 먼지 괴물 탐지 중...'}
                {gameStage === 'battle' && '2. 먼지 괴물 물리치기!'}
                {gameStage === 'upload_clean' && '3. 청소 완료 검증'}
                {gameStage === 'scanning_clean' && '3. 청소 검증 중...'}
                {gameStage === 'victory' && '🎉 임무 성공!'}
              </strong>
            </div>
            <div className="score-badge">
              ⭐ 점수: <span className="score-number">{score}</span>
            </div>
          </div>
        )}

        {/* ==========================================
            STAGE 1: WELCOME ONBOARDING
           ========================================== */}
        {gameStage === 'welcome' && (
          <div className="step-container welcome-section">
            <SparkyIcon className="cute-character" />
            <div className="character-bubble">
              "안녕! 나는 너의 방을 반짝반짝 빛나게 지켜줄 정리 요정 <strong>Sparky</strong>야! <br />
              내 AI 먼지 레이더로 방에 몰래 숨은 <strong>먼지 몬스터</strong>들을 함께 무찌르자! 준비됐니?"
            </div>

            <div className="mode-buttons">
              <button className="btn btn-primary btn-lg" onClick={() => startNewGame(apiKey ? 'real' : 'demo')}>
                🎮 {apiKey ? '실제 AI 카메라로 시작!' : '데모 체험 게임 시작!'}
              </button>
              {apiKey && (
                <button className="btn btn-outline" onClick={() => startNewGame('demo')}>
                  🔬 데모 체험(API 없이 가상 스캔)
                </button>
              )}
            </div>
          </div>
        )}

        {/* ==========================================
            STAGE 2: MESSY PHOTO UPLOAD
           ========================================== */}
        {gameStage === 'upload_messy' && (
          <div className="step-container" style={{ gap: '20px' }}>
            <h3 style={{ fontFamily: 'var(--font-game)', fontSize: '1.6rem', color: 'var(--color-primary)' }}>
              📸 방 사진을 찍어서 올려줘!
            </h3>
            <p style={{ color: '#666', textAlign: 'center', maxWidth: '500px' }}>
              장난감, 책, 양말이 널브러져 있는 방 바닥이나 카펫 쪽 사진을 잘 나오게 찍어주면,
              어느 자리에 먼지 몬스터가 숨어있는지 찾아낼 거야!
            </p>

            <div className="upload-zone" onClick={() => messyFileRef.current.click()}>
              <svg className="upload-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              <div className="upload-title">어지러운 방 사진 선택하기</div>
              <div className="upload-desc">이곳을 클릭하여 사진을 올리거나 카메라를 켜서 촬영하세요</div>
              {gameMode === 'demo' && <div className="demo-badge">Demo Mode</div>}
            </div>

            <input
              type="file"
              accept="image/*"
              className="file-input"
              ref={messyFileRef}
              onChange={handleMessyPhotoUpload}
            />

            <div style={{ display: 'flex', gap: '12px', width: '100%', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={startWithSampleIllustration}>
                🎨 테스트용 샘플 일러스트로 체험하기
              </button>
              <button className="btn btn-outline" onClick={() => setGameStage('welcome')}>뒤로가기</button>
            </div>

            {errorMessage && (
              <div style={{ color: 'red', fontWeight: 'bold', marginTop: '10px', fontSize: '0.9rem' }}>
                ⚠️ {errorMessage}
              </div>
            )}
          </div>
        )}

        {/* ==========================================
            STAGE 3: SCANNING MESSY ROOM
           ========================================== */}
        {gameStage === 'scanning_messy' && (
          <div className="step-container" style={{ gap: '20px' }}>
            <h3 style={{ fontFamily: 'var(--font-game)', fontSize: '1.6rem', color: '#00f3ff' }}>
              🔍 먼지 몬스터 감지 레이더 작동 중!
            </h3>
            <p>AI가 바닥을 스캔하여 정리할 물건과 몬스터를 탐지하고 있어요...</p>

            <div className="scanner-viewport">
              {messyImage === 'vector_illustration_room' ? (
                <PlayroomIllustration clean={false} activeMonsters={monsters} />
              ) : (
                <img src={messyImage} className="room-image" alt="Messy Room Scan" />
              )}
              <div className="laser-overlay">
                <div className="laser-grid"></div>
                <div className="laser-line"></div>
              </div>
              <div className="scanning-text-overlay">
                <div className="scan-pulse-dot"></div>
                <span>방 환경 정밀 분석 중...</span>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            STAGE 4: BATTLE ARENA (MONSTER OVERLAY)
           ========================================== */}
        {gameStage === 'battle' && (
          <div className="step-container arena-container">
            <div className="instructions-card">
              🌟 <strong>몬스터들이 바닥에 달라붙어 있어요!</strong><br />
              사진 위 wiggling 몬스터들을 터치하면 재미있는 대사를 읽을 수 있어요.
              방을 깨끗이 치워 몬스터들의 기운을 뺏고, <strong>아래 사진 촬영 버튼</strong>으로 정리정돈 결과를 검증하세요!
              <br />
              <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)' }}>
                * 아이가 직접 몬스터를 클릭하여 청소기 흡입을 할 수도 있습니다! (몬스터 클릭시 점수 업)
              </span>
            </div>

            <div className="scanner-viewport">
              {messyImage === 'vector_illustration_room' ? (
                <PlayroomIllustration clean={false} activeMonsters={monsters} />
              ) : (
                <img src={messyImage} className="room-image" alt="Room Battle Arena" />
              )}

              {/* Overlaid Monsters */}
              {monsters.map((monster) => {
                const isAbsorbing = absorbingMonsters.includes(monster.id);
                return (
                  <div
                    key={monster.id}
                    className={`monster-pin ${isAbsorbing ? 'is-absorbing' : ''}`}
                    style={{
                      left: `${monster.x}%`,
                      top: `${monster.y}%`,
                    }}
                    onClick={() => handleMonsterClick(monster)}
                  >
                    {/* Speech bubble popup */}
                    {activeSpeechMonsterId === monster.id && (
                      <div className="monster-speech">
                        <span className="monster-speech-target">[{monster.name}]</span>
                        <span>{getMonsterSpeechBubble(monster)}</span>
                        <button
                          className="btn btn-success btn-sm"
                          style={{ fontSize: '0.65rem', padding: '2px 6px', marginTop: '4px', borderRadius: '4px' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            absorbSingleMonster(monster.id);
                          }}
                        >
                          🌀 흡입하기!
                        </button>
                      </div>
                    )}

                    {/* Sound Ripple Indicator */}
                    <div className="sound-ripple" style={{ animationDelay: `${monster.id * 0.4}s` }}></div>

                    {/* Actual vector graphic */}
                    <MonsterIcon type={monster.type} size={monster.size * 5 + 30} id={monster.id} />
                  </div>
                );
              })}
            </div>

            {/* Clean Verification Action Area */}
            <div className="clean-actions">
              <h4 style={{ fontFamily: 'var(--font-game)', fontSize: '1.3rem', color: 'var(--color-success)' }}>
                🧼 청소를 완료했나요?
              </h4>
              <p style={{ fontSize: '0.9rem', color: '#666', textAlign: 'center' }}>
                몬스터들이 밟고 있는 물건들을 다 치우고, 똑같은 자리에서 <strong>청소 완료 사진</strong>을 찍어주세요!
              </p>

              <div className="btn-group">
                {messyImage === 'vector_illustration_room' ? (
                  <button className="btn btn-success btn-lg" onClick={startCleanIllustrationVerification}>
                    🌟 샘플 룸 청소 완료! 검증하기
                  </button>
                ) : (
                  <>
                    <button className="btn btn-success btn-lg" onClick={() => cleanFileRef.current.click()}>
                      📸 깨끗해진 방 사진 업로드
                    </button>
                    <input
                      type="file"
                      accept="image/*"
                      className="file-input"
                      ref={cleanFileRef}
                      onChange={handleCleanPhotoUpload}
                    />
                  </>
                )}

                <button className="btn btn-secondary" onClick={handleSimulateCleanComplete}>
                  🌀 초간편 자동 흡입 (치우기 완료)
                </button>
                <button className="btn btn-outline" onClick={() => setGameStage('upload_messy')}>
                  🔄 사진 다시 올리기
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            STAGE 5: SCANNING CLEAN ROOM
           ========================================== */}
        {gameStage === 'scanning_clean' && (
          <div className="step-container" style={{ gap: '20px' }}>
            <h3 style={{ fontFamily: 'var(--font-game)', fontSize: '1.6rem', color: 'var(--color-success)' }}>
              🔎 깨끗해진 방 청소 검증 필터 가동!
            </h3>
            <p>AI가 널브러져 있던 물건들이 제대로 정리되었는지 판별하고 있어요...</p>

            <div className="scanner-viewport">
              {cleanImage === 'vector_illustration_room_clean' ? (
                <PlayroomIllustration clean={true} />
              ) : (
                <img src={cleanImage} className="room-image" alt="Clean Room Scan" />
              )}
              <div className="laser-overlay">
                <div className="laser-grid"></div>
                <div className="laser-line"></div>
              </div>
              <div className="scanning-text-overlay" style={{ color: 'var(--color-success)', borderColor: 'var(--color-success)' }}>
                <div className="scan-pulse-dot" style={{ background: 'var(--color-success)', boxShadow: '0 0 10px var(--color-success)' }}></div>
                <span>청소 완성도 매칭 검사 중...</span>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            STAGE 6: VICTORY CELEBRATION
           ========================================== */}
        {gameStage === 'victory' && (
          <div className="celebration-screen">
            {/* Confetti particles */}
            {confetti.map((c) => (
              <div
                key={c.id}
                className="confetti-piece"
                style={{
                  backgroundColor: c.color,
                  left: `${c.left}%`,
                  animationDelay: `${c.delay}s`,
                  width: `${c.size}px`,
                  height: `${c.size}px`,
                  transform: `rotate(${c.rotate}deg)`
                }}
              />
            ))}

            <div className="victory-banner">
              🏆 청소 완료!
            </div>

            <SparkyIcon className="victory-character" size={150} />

            <div className="score-pop-animation">
              <span>🌟 방이 반짝반짝! 🌟</span>
              <strong className="score-number" style={{ fontSize: '2.5rem' }}>{score}점!</strong>
            </div>

            <div className="victory-feedback">
              {aiFeedback || "우와! 우리 어린이가 몬스터들을 아주 먼지하나 없이 깨끗하게 무찔렀어! 방을 스스로 깔끔하게 다 정리하다니 정말 초특급 멋쟁이야! 정리 수호신 임명 완료! ✨"}
            </div>

            <div className="btn-group">
              <button className="btn btn-primary btn-lg" onClick={() => startNewGame(gameMode)}>
                🔄 한 번 더 도전하기!
              </button>
              <button className="btn btn-outline" onClick={() => setGameStage('welcome')}>
                🏠 메인화면으로
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="game-footer">
        <div>
          💡 <span className="footer-tip">부모님 가이드:</span> 아이와 함께 실제로 방을 정리한 뒤 청소 완료 사진을 찍으면 교육 효과가 극대화됩니다!
        </div>
        <div style={{ opacity: 0.7 }}>
          Antigravity AI Sparkle Quest Frontend Client SPA v1.0.0. No Backend required.
        </div>
      </footer>
    </div>
  );
}

export default App;
