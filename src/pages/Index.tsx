import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Asterisk, CircleDot, MapPin, Radio, Sparkles, X, Trash2, Upload } from 'lucide-react';

const worlds = [
  { name: 'BLUE FIELD', bg: '#020308', ink: '#f4f3ec', accent: '#1537ff', pulse: '#9df200', headerBg: '#1537ff', headerInk: '#ffff00', smallText: '#9df200' },
  { name: 'ACID CLUB', bg: '#9df200', ink: '#050505', accent: '#7517ff', pulse: '#f4f0df', headerBg: '#1537ff', headerInk: '#ffff00', smallText: '#7517ff' },
  { name: 'PINK POSTER', bg: '#ff007f', ink: '#050505', accent: '#00ffff', pulse: '#f4f3ec', headerBg: '#9df200', headerInk: '#050505', smallText: '#00ffff' },
  { name: 'ORANGE GLOW', bg: '#ff4d00', ink: '#050505', accent: '#1537ff', pulse: '#f4f3ec', headerBg: '#1537ff', headerInk: '#ffffff', smallText: '#1537ff' },
  { name: 'ELECTRIC BLUE', bg: '#1537ff', ink: '#f4f3ec', accent: '#9df200', pulse: '#ff007f', headerBg: '#ff4d00', headerInk: '#ffff00', smallText: '#9df200' },
  { name: 'INFRARED', bg: '#f4f0df', ink: '#050505', accent: '#ee1d38', pulse: '#ff4d00', headerBg: '#050505', headerInk: '#f4f0df', smallText: '#ee1d38' },
];

const profiles = [
  {
    handle: '@shlok.v',
    role: 'systems builder',
    city: 'Mumbai, IN',
    company: 'Orbit Labs',
    club: 'Product Circle',
    socials: ['insta', 'linkedin', 'club pass'],
    mission: 'building cool shit with even cooler people.',
    tags: ['product', 'design', 'startups', 'tech', 'clubs'],
    style: 'acid',
    index: '001',
    stickers: ['FOCUS MODE', '🚀', 'BETA BABY', '🎧'],
  },
  {
    handle: 'aya.n',
    role: 'visual designer',
    city: 'Delhi, IN',
    company: 'Studio Soft Chaos',
    club: 'Design Mafia',
    socials: ['insta', 'behance', 'linkedin'],
    mission: 'designing things that make sense and feel something.',
    tags: ['ui/ux', 'branding', 'motion', 'fashion'],
    style: 'chrome',
    index: '002',
    stickers: ['🎨', 'SMILE', 'CHROME', '🎬'],
  },
  {
    handle: 'nightshift.exe',
    role: 'ai engineer',
    city: 'Bangalore, IN',
    company: 'Midnight Tools',
    club: 'AI Builders Club',
    socials: ['github', 'discord', 'linkedin'],
    mission: 'web apps, ai tools, automation, backend systems.',
    tags: ['code', 'agents', 'music', '1 AM'],
    style: 'silver',
    index: '003',
    stickers: ['⌘', 'COFFEE > CODE', 'SHIP IT', '🎮'],
  },
  {
    handle: 'rhea.m',
    role: 'community architect',
    city: 'Pune, IN',
    company: 'Culture Dept.',
    club: 'Campus Afterhours',
    socials: ['insta', 'linkedin', 'events'],
    mission: 'people > everything else.',
    tags: ['events', 'culture', 'content', 'clubs'],
    style: 'orange',
    index: '004',
    stickers: ['GOOD VIBES ONLY', '🎤', 'NO GHOSTING', '🏏'],
  },
  {
    handle: 'kabir_k',
    role: 'student founder',
    city: 'Chennai, IN',
    company: 'Third MVP',
    club: 'Founder Dorm',
    socials: ['linkedin', 'discord', 'pitch'],
    mission: 'building my third MVP and looking for a co-founder.',
    tags: ['finance', 'growth', 'reading', 'product'],
    style: 'editorial',
    index: '005',
    stickers: ['KEEP GOING', '📚', 'DEMO DAY', '🎸'],
  },
];

const events = [
  ['HACK NIGHT 3.0', '24.06.26', 'Bangalore', 'orange'],
  ['AI BUILDERS CLUB', '27.06.26', 'Mumbai', 'mono'],
  ['BUILD SHIP REPEAT', '01.07.26', 'Delhi', 'acid'],
  ['NEW SIGNAL NEAR YOU', '05.07.26', 'Pune', 'blue'],
];

const communities = ['founders at 2 AM', 'design kids', 'club runners', 'hackathon teams', 'film people', 'research labs', 'campus builders', 'bedroom producers', 'ai toolmakers'];

const kineticRows = [
  ['EVERYONE', 'EV3RY0NE', 'E V E R Y O N E', 'EVERYONE'],
  ['IS TRYING', '1S TRY!NG', 'IS / TRYING', 'IS TRYING'],
  ['TO BECOME', 'TO B3COME', 'TO_BECOME', 'TO BECOME'],
  ['SOMETHING', 'S0METH1NG', 'SOME THING', 'SOMETHING'],
];

const mutationMap: Record<number, string> = {
  2: '3',
  5: 'Y',
  9: '1',
  14: 'T',
  17: 'Y',
  23: 'B',
  27: '0',
  31: 'E',
  34: '!',
};

const OrbitLanding = () => {
  const [world, setWorld] = useState(0);
  const [showHeader, setShowHeader] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isPlaying, setIsPlaying] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isMinimised, setIsMinimised] = useState(false);
  const tracks = useMemo(() => [
    'ORBIT_SIGNAL_142BPM.MP3',
    'ACID_PROXIMITY_LOCK.MP3',
    'CYBER_TRANS_FEED.MP3',
  ], []);

  const { scrollYProgress } = useScroll();
  const fracture = useTransform(scrollYProgress, [0.12, 0.32], [0, 1]);
  const typeScale = useTransform(scrollYProgress, [0.04, 0.22], [1, 1.22]);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const next = Math.min(worlds.length - 1, Math.floor((scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight)) * worlds.length));
      setWorld(next);
      setShowHeader(scrollY > window.innerHeight * 1.15);
    };
    const onMouseMove = (event: MouseEvent) => setMouse({ x: event.clientX, y: event.clientY });
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const activeWorld = worlds[world];

  return (
    <main
      className="orbit-page"
      style={{
        ['--orbit-bg' as string]: activeWorld.bg,
        ['--orbit-ink' as string]: activeWorld.ink,
        ['--orbit-accent' as string]: activeWorld.accent,
        ['--orbit-pulse' as string]: activeWorld.pulse,
        ['--orbit-header-bg' as string]: activeWorld.headerBg || activeWorld.accent,
        ['--orbit-header-ink' as string]: activeWorld.headerInk || activeWorld.ink,
        ['--orbit-small-text' as string]: activeWorld.smallText || activeWorld.pulse,
        ['--mx' as string]: `${mouse.x}px`,
        ['--my' as string]: `${mouse.y}px`,
      }}
    >
      <GravityCursor />
      {showHeader && (
        <header className="sticky-orbit-header">
          <div className="sticky-brand">
            <span>ORBIT</span>
            <CircleDot size={14} style={{ display: 'inline-block', marginLeft: '6px', verticalAlign: 'middle' }} />
          </div>
          <div className="sticky-status">
            <span className="pulse-dot" />
            <span>LIVE SIGNAL LOCK // {activeWorld.name}</span>
          </div>
        </header>
      )}
      <nav className="orbit-nav">
        <Link to="/" className="orbit-mark" aria-label="Orbit home">
          <span>ORBIT</span>
          <CircleDot size={18} />
        </Link>
        <div className="orbit-nav__signal">
          <span>{activeWorld.name}</span>
          <span>PROXIMITY NETWORK</span>
        </div>
        <Link to="/signup" className="orbit-enter">
          ENTER SIGNAL <ArrowUpRight size={16} />
        </Link>
      </nav>

      <section className="orbit-hero">
        <HeroSignalField />
        <div className="hero-copy">
          <motion.p style={{ scale: typeScale }} className="hero-kicker">REAL PEOPLE. NEAR YOU. IN MOTION.</motion.p>
          <h1 aria-label="Orbit">FIND THE PEOPLE<br />WHO CHANGE YOUR WEATHER.</h1>
          <div className="hero-footer">
            <p>Orbit is a proximity layer for builders, artists, founders, researchers, club leaders, and everyone trying to become something.</p>
            <Link to="/signup">request access <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>

      <KineticFracture progress={fracture} />

      <section className="identity-lab">
        <div className="lab-heading">
          <span><Asterisk size={18} /> ORBIT IDENTITIES</span>
          <h2>Profiles as personal posters, not profile cards.</h2>
        </div>
        <IdentityPlayground />
      </section>

      <section className="assembly-section">
        <div>
          <span className="section-code">SIGNAL FIELD IN MOTION</span>
          <h2>Orbit the people you actually want to.</h2>
          <p style={{ marginTop: '20px', fontSize: '15px', maxWidth: '380px' }}>Hover to warp the ASCII signal mapping of the Orbit Cover Art, rendered live in retro Y2K cyber-terminal simulation.</p>
        </div>
        <OffWhiteCoverArt />
      </section>

      <section className="poster-events">
        <span className="section-code">EVENTS ARE FLYERS</span>
        <div className="poster-strip">
          {events.map(([title, date, city, tone]) => <EventPoster key={title} title={title} date={date} city={city} tone={tone} />)}
        </div>
      </section>

      <section className="community-constellation" style={{ position: 'relative' }}>
        <div className="ascii-field" style={{ pointerEvents: 'auto', opacity: 1, zIndex: 1, inset: 0, width: '100%', height: '100%' }}>
          <InteractiveSphereField />
        </div>
        <div className="constellation-copy" style={{ zIndex: 2 }}>
          <span className="section-code">COMMUNITIES WITHOUT BOXES</span>
          <h2>Not space. Not groups. Human constellations.</h2>
          <p>Orbit treats communities like living signal clusters: temporary, local, high-intent, and weirdly specific.</p>
        </div>
        <div className="node-field">
          {communities.map((community, index) => (
            <span key={community} style={{ ['--i' as string]: index }}>{community}</span>
          ))}
        </div>
      </section>

      <HackathonSignal />

      <RetroTvTower />


      <section className="final-signal">
        <div className="final-ascii" aria-hidden>+ + + ORBIT SIGNAL / LOCAL PEOPLE / REAL LIFE / ORBIT SIGNAL + + +</div>
        <div className="final-badge"><Sparkles size={18} /> LIVE NEAR YOU <X size={16} /></div>
        <h2><span>OR8IT</span><span>0R_B_I_T</span><span>ORBIT</span></h2>
        <p>People do not need more connections. They need better people around them.</p>
        <Link to="/signup">find your orbit <Radio size={18} /></Link>
      </section>

      {/* Floating Y2K Winamp-Style Signal Player */}
      <div className={`y2k-winamp-player ${isMinimised ? 'minimized' : ''}`}>
        <div className="winamp-header">
          <span>WIN-ORBIT v1.99</span>
          <div className="winamp-controls-mini">
            <button className="winamp-min-btn" onClick={() => setIsMinimised(!isMinimised)}>
              {isMinimised ? '⤢' : '_'}
            </button>
          </div>
        </div>
        <div className="winamp-body">
          <div className="winamp-display">
            <div className="track-ticker">
              <div className="ticker-text">{tracks[trackIndex]} // PLAYING</div>
            </div>
            <div className="winamp-stats">
              <span className="bitrate">192kbps</span>
              <span className="khz">44kHz</span>
            </div>
          </div>
          <div className="winamp-viz">
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={i}
                className="viz-bar"
                style={{
                  height: isPlaying ? `${Math.floor(Math.random() * 26) + 4}px` : '4px',
                  animationDelay: `${i * 0.08}s`,
                }}
              />
            ))}
          </div>
          <div className="winamp-controls">
            <button onClick={() => setTrackIndex(prev => (prev - 1 + tracks.length) % tracks.length)}>PREV</button>
            <button onClick={() => setIsPlaying(!isPlaying)} className="play-pause-btn">{isPlaying ? 'PAUSE' : 'PLAY'}</button>
            <button onClick={() => setTrackIndex(prev => (prev + 1) % tracks.length)}>NEXT</button>
          </div>
        </div>
      </div>
    </main>
  );
};

const GravityCursor = () => <div className="gravity-cursor" aria-hidden />;

const GlitchLetter = ({ letter, index }: { letter: string; index: number }) => {
  const [glitchState, setGlitchState] = useState({
    char: letter,
    color: 'var(--orbit-ink)',
    fontFamily: 'inherit',
    transform: 'none',
  });

  useEffect(() => {
    if (letter === ' ' || letter === '.') return;

    const interval = setInterval(() => {
      if (Math.random() > 0.88) {
        const fonts = [
          'Impact, Arial Black, sans-serif',
          'Courier New, monospace',
          'Georgia, serif',
          'Trebuchet MS, sans-serif',
          'system-ui'
        ];
        const colors = ['#9df200', '#1537ff', '#ff4d00', '#ee1d38', '#7517ff'];
        const rotations = ['-6deg', '6deg', '-12deg', '12deg', '0deg'];
        const scales = ['1.25', '0.85', '1.15', '0.95', '1'];

        let symbols = [letter];
        const upper = letter.toUpperCase();
        if (upper === 'E') symbols = ['E', '3', '∃', '€', 'E'];
        else if (upper === 'S') symbols = ['S', '5', '$', '§', 'S'];
        else if (upper === 'T') symbols = ['T', '7', '+', '†', 'T'];
        else if (upper === 'O') symbols = ['O', '0', 'Ø', '*', 'O'];
        else if (upper === 'A') symbols = ['A', '4', '▲', '@', 'A'];
        else if (upper === 'I') symbols = ['I', '1', '!', '|', 'I'];
        else if (upper === 'B') symbols = ['B', '8', 'ß', 'B'];
        else if (upper === 'M') symbols = ['M', 'W', 'μ', 'M'];
        else if (upper === 'N') symbols = ['N', 'И', '₦', 'N'];
        else if (upper === 'G') symbols = ['G', '6', '9', 'G'];
        else if (upper === 'R') symbols = ['R', 'Я', '®', 'R'];
        else if (upper === 'Y') symbols = ['Y', '¥', 'Y', '7'];
        else if (upper === 'C') symbols = ['C', '¢', '©', 'C'];

        const randomChar = symbols[Math.floor(Math.random() * symbols.length)];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const randomFont = fonts[Math.floor(Math.random() * fonts.length)];
        const randomRot = rotations[Math.floor(Math.random() * rotations.length)];
        const randomScale = scales[Math.floor(Math.random() * scales.length)];

        setGlitchState({
          char: randomChar,
          color: randomColor,
          fontFamily: randomFont,
          transform: `rotate(${randomRot}) scale(${randomScale})`,
        });

        setTimeout(() => {
          setGlitchState({
            char: letter,
            color: 'var(--orbit-ink)',
            fontFamily: 'inherit',
            transform: 'none',
          });
        }, 120 + Math.random() * 200);
      }
    }, 600 + Math.random() * 1000);

    return () => clearInterval(interval);
  }, [letter]);

  return (
    <motion.span
      style={{
        display: 'inline-block',
        color: glitchState.color,
        fontFamily: glitchState.fontFamily,
        transform: glitchState.transform,
        transition: 'color 0.08s ease, transform 0.08s ease',
      }}
    >
      {glitchState.char === ' ' ? '\u00a0' : glitchState.char}
    </motion.span>
  );
};

const KineticFracture = ({ progress }: { progress: any }) => (
  <section className="fracture-section">
    <motion.div style={{ opacity: useTransform(progress, [0, 1], [1, 0.96]) }} className="mega-line">
      {'EVERYONE IS TRYING TO BECOME SOMETHING.'.split('').map((letter, index) => (
        <GlitchLetter key={`${letter}-${index}`} letter={letter} index={index} />
      ))}
    </motion.div>
    <motion.div style={{ opacity: useTransform(progress, [0.44, 1], [0, 1]) }} className="emergent-words">
      <span>BUILDERS</span>
      <span>DESIGNERS</span>
      <span>FOUNDERS</span>
      <span>CREATORS</span>
      <span>YOUR PEOPLE</span>
    </motion.div>
  </section>
);

const HeroSignalField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animation = 0;
    const mouse = { x: -900, y: -900 };
    const points: Array<{ x: number; y: number; baseX: number; baseY: number; ring: number; phase: number; alpha: number }> = [];

    const build = () => {
      width = canvas.width = window.innerWidth * devicePixelRatio;
      height = canvas.height = Math.max(window.innerHeight, 720) * devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${Math.max(window.innerHeight, 720)}px`;
      points.length = 0;
      const cx = width / 2;
      const cy = height * 0.45;
      const textCanvas = document.createElement('canvas');
      textCanvas.width = width;
      textCanvas.height = height;
      const tctx = textCanvas.getContext('2d');
      if (!tctx) return;
      tctx.fillStyle = '#fff';
      tctx.font = `900 ${Math.min(width * 0.18, 280 * devicePixelRatio)}px Arial Black, Impact, sans-serif`;
      tctx.textAlign = 'center';
      tctx.textBaseline = 'middle';
      tctx.fillText('ORBIT', cx, cy);
      const pixels = tctx.getImageData(0, 0, width, height).data;
      const step = Math.max(11, Math.floor(width / 170));

      for (let y = height * 0.16; y < height * 0.72; y += step) {
        for (let x = width * 0.08; x < width * 0.92; x += step) {
          const dx = x - cx;
          const dy = y - cy;
          const radius = Math.sqrt(dx * dx + dy * dy);
          const ring = Math.round(radius / (step * 2.2));
          const textHit = pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 20;
          const orbitLine = Math.abs((radius % (step * 4.4)) - step * 2.2) < step * 0.22;
          const verticalSignal = Math.abs(dx) < step * 0.18 || Math.abs(dy) < step * 0.18;
          const keep = textHit || orbitLine || (verticalSignal && ring % 5 === 0);
          if (keep) {
            points.push({
              x, y,
              baseX: x,
              baseY: y,
              ring,
              phase: (x * 0.002 + y * 0.003) % Math.PI,
              alpha: textHit ? 0.86 : 0.26,
            });
          }
        }
      }
    };

    const draw = () => {
      frame += 0.01;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(0,0,0,0.09)';
      ctx.fillRect(0, 0, width, height);
      const mx = mouse.x * devicePixelRatio;
      const my = mouse.y * devicePixelRatio;
      const scrollShift = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));

      points.forEach((point, index) => {
        const dx = point.baseX - mx;
        const dy = point.baseY - my;
        const dist = Math.max(80, Math.sqrt(dx * dx + dy * dy));
        const bend = Math.min(44 * devicePixelRatio, 9000 / dist);
        const angle = Math.atan2(dy, dx) + Math.PI / 2;
        const wave = Math.sin(frame * 2 + point.phase + point.ring * 0.18) * 5 * devicePixelRatio;
        const reorganize = Math.sin(index * 0.04 + scrollShift * Math.PI * 3) * 38 * scrollShift * devicePixelRatio;
        const x = point.baseX + Math.cos(angle) * bend + wave + reorganize;
        const y = point.baseY + Math.sin(angle) * bend + Math.cos(frame + point.ring) * 4 * devicePixelRatio;
        const size = (point.alpha > 0.5 ? 1.45 : 0.75) * devicePixelRatio;
        ctx.fillStyle = point.alpha > 0.5
          ? `rgba(245,245,238,${0.42 + Math.sin(frame + point.phase) * 0.18})`
          : `rgba(157,242,0,${0.16 + (point.ring % 7) * 0.018})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.strokeStyle = 'rgba(21,55,255,0.38)';
      ctx.lineWidth = devicePixelRatio;
      for (let ring = 4; ring < 22; ring += 3) {
        ctx.beginPath();
        ctx.ellipse(width / 2, height * 0.45, ring * 18 * devicePixelRatio, ring * 10 * devicePixelRatio, frame * 0.08, 0, Math.PI * 2);
        ctx.stroke();
      }
      animation = requestAnimationFrame(draw);
    };

    const onMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    build();
    draw();
    window.addEventListener('resize', build);
    window.addEventListener('mousemove', onMove);
    return () => {
      cancelAnimationFrame(animation);
      window.removeEventListener('resize', build);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-signal-canvas" aria-label="Computational Orbit signal field" />;
};

const ProfileArtifact = ({ profile }: { profile: typeof profiles[number] }) => (
  <article className={`profile-artifact ${profile.style}`}>
    <div className="artifact-noise" />
    <header>
      <div>
        <strong>{profile.handle}</strong>
        <span>{profile.role}</span>
      </div>
      <b>{profile.index}</b>
    </header>
    <div className="portrait">
      <div className="portrait-face" />
      <div className="halftone" />
    </div>
    <div className="profile-meta">
      <span>{profile.company}</span>
      <span>{profile.club}</span>
    </div>
    <p className="mission">{profile.mission}</p>
    <div className="location"><MapPin size={13} />{profile.city}</div>
    <div className="tag-cloud">
      {profile.tags.map(tag => <span key={tag}>{tag}</span>)}
    </div>
    <div className="social-strip">
      {profile.socials.map(social => <span key={social}>{social}</span>)}
    </div>
    <div className="sticker-layer">
      {(profile.index === '001' || profile.index === '003' || profile.index === '004' ? profile.stickers : []).map((sticker, index) => (
        <motion.i
          key={sticker}
          style={{ ['--s' as string]: index }}
          initial={{ opacity: 0, y: -150, scale: 2.6, rotate: index % 2 ? -34 : 30 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotate: -12 + index * 11 }}
          viewport={{ once: false, amount: 0.55 }}
          transition={{ type: 'spring', stiffness: 420, damping: 18, delay: index * 0.16 }}
        >
          {sticker}
        </motion.i>
      ))}
    </div>
  </article>
);

const StickerHand = () => (
  <div className="sticker-hand" aria-hidden>
    <pre>{String.raw`    ..::::.
  .::::::::.
  :::  ::::
  :::  ::::
  ::::::::
     ||   ✦
     ||  🎧
  ___||_____`}</pre>
  </div>
);

const ScrollAssembly = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let animation = 0;
    let time = 0;
    let points: Array<{ ox: number; oy: number; t1x: number; t1y: number; t2x: number; t2y: number; t3x: number; t3y: number; tone: number }> = [];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      points = [];
      const w = canvas.width;
      const h = canvas.height;
      const textCanvas = document.createElement('canvas');
      textCanvas.width = w;
      textCanvas.height = h;
      const tctx = textCanvas.getContext('2d');
      if (!tctx) return;
      tctx.fillStyle = '#fff';
      tctx.font = `900 ${Math.min(w * 0.22, 150 * devicePixelRatio)}px Arial Black, Impact, sans-serif`;
      tctx.textAlign = 'center';
      tctx.textBaseline = 'middle';
      tctx.fillText('ORBIT', w * 0.56, h * 0.52);
      const pixels = tctx.getImageData(0, 0, w, h).data;
      const orbitTargets: Array<[number, number]> = [];
      const step = Math.max(8, Math.floor(w / 138));
      for (let y = h * 0.22; y < h * 0.78; y += step) {
        for (let x = w * 0.08; x < w * 0.94; x += step) {
          if (pixels[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 30) orbitTargets.push([x, y]);
        }
      }

      for (let i = 0; i < 2600; i++) {
        const seed = Math.sin(i * 91.7) * 10000;
        const rand = seed - Math.floor(seed);
        const a = i * 0.075;
        const body = Math.sqrt(i % 900) / 30;
        const head = i % 5 === 0;
        const mapA = i * 0.031;
        const route = i % 4;
        const target = orbitTargets[i % orbitTargets.length] || [w * 0.55, h * 0.5];
        const t1x = w * 0.22 + Math.sin(a) * (head ? 42 : 95 * body) * devicePixelRatio;
        const t1y = h * (head ? 0.28 : 0.55) + Math.cos(a * 1.2) * (head ? 42 : 160 * body) * devicePixelRatio;
        const t2x = w * (0.18 + route * 0.18) + Math.cos(mapA) * (50 + route * 18) * devicePixelRatio;
        const t2y = h * (0.34 + (route % 2) * 0.25) + Math.sin(mapA * 1.7) * (42 + route * 16) * devicePixelRatio;
        points.push({
          ox: rand * w,
          oy: ((Math.sin(i * 37.1) * 10000) % 1 + 1) % 1 * h,
          t1x,
          t1y,
          t2x,
          t2y,
          t3x: target[0],
          t3y: target[1],
          tone: i % 17,
        });
      }
    };

    const render = () => {
      time += 0.015;
      const rect = canvas.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.strokeStyle = '#9df200';
      ctx.lineWidth = 2 * devicePixelRatio;
      ctx.beginPath();
      ctx.arc(canvas.width * 0.23, canvas.height * 0.28, 42 * devicePixelRatio, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeRect(canvas.width * 0.13, canvas.height * 0.38, 160 * devicePixelRatio, 210 * devicePixelRatio);
      ctx.font = `900 ${Math.min(canvas.width * 0.2, 142 * devicePixelRatio)}px Arial Black, Impact, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = '#1537ff';
      ctx.strokeText('ORBIT', canvas.width * 0.57, canvas.height * 0.53);
      ctx.restore();
      points.forEach((point, i) => {
        const p1 = Math.min(1, progress / 0.38);
        const p2 = Math.min(1, Math.max(0, (progress - 0.32) / 0.34));
        const p3 = Math.min(1, Math.max(0, (progress - 0.62) / 0.34));
        const ax = point.ox + (point.t1x - point.ox) * p1;
        const ay = point.oy + (point.t1y - point.oy) * p1;
        const bx = ax + (point.t2x - ax) * p2;
        const by = ay + (point.t2y - ay) * p2;
        const x = bx + (point.t3x - bx) * p3 + Math.sin(time + i * 0.02) * 4 * devicePixelRatio;
        const y = by + (point.t3y - by) * p3 + Math.cos(time + i * 0.018) * 3 * devicePixelRatio;
        ctx.fillStyle = point.tone === 0 ? 'rgba(157,242,0,0.96)' : point.tone === 1 ? 'rgba(21,55,255,0.92)' : point.tone === 2 ? 'rgba(255,77,0,0.9)' : 'rgba(244,240,223,0.72)';
        ctx.fillRect(x, y, 1.65 * devicePixelRatio, 1.65 * devicePixelRatio);
      });
      ctx.fillStyle = 'rgba(157,242,0,0.9)';
      ctx.font = `${12 * devicePixelRatio}px monospace`;
      ctx.textAlign = 'left';
      ctx.fillText(progress < 0.36 ? '01 PEOPLE SHAPE' : progress < 0.64 ? '02 LOCAL CLUSTERS' : '03 ORBIT WORDMARK', 22 * devicePixelRatio, 28 * devicePixelRatio);
      animation = requestAnimationFrame(render);
    };

    build();
    render();
    window.addEventListener('resize', build);
    return () => {
      cancelAnimationFrame(animation);
      window.removeEventListener('resize', build);
    };
  }, []);

  return <canvas ref={ref} className="assembly-canvas" />;
};

const HackathonSignal = () => (
  <section className="hackathon-signal">
    <div className="hack-copy">
      <span className="section-code">HACKATHON MODE</span>
      <h2>The room becomes searchable.</h2>
      <p>Orbit turns a venue into a live signal poster: who is nearby, what they are building, what clubs they run, and where the highest-energy pockets are forming.</p>
    </div>
    <div className="hack-map" aria-label="Hackathon location signal visualization">
      <div className="venue-grid" />
      {['main stage', 'demo pit', 'design kids', 'founder couch', 'club leads', 'builders row'].map((label, index) => (
        <div key={label} className="venue-pin" style={{ ['--i' as string]: index }}>
          <span>{label}</span>
        </div>
      ))}
      <div className="radar-phone">
        <b>ORBIT</b>
        <strong>12 SIGNALS<br />IN RANGE</strong>
        <small>Hackstreet 7.0 / 21:43 / 32m radius</small>
      </div>
      <div className="match-feed">
        <span>@maya.ui / design systems / 14m</span>
        <span>@zero_cool / ai tools / 21m</span>
        <span>@rhea.m / club lead / 08m</span>
      </div>
    </div>
  </section>
);

const EventPoster = ({ title, date, city, tone }: { title: string; date: string; city: string; tone: string }) => (
  <article className={`event-poster ${tone}`}>
    <span>{date}</span>
    <h3>{title}</h3>
    <div className="poster-orb" />
    <p>{city}</p>
    <small>ORBIT POP-UP SIGNAL</small>
  </article>
);

const InteractiveSphereField = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrameId = 0;
    let time = 0;

    const orbiters = Array.from({ length: 8 }, (_, i) => {
      const angles = [0, 45, 90, 135, 180, 225, 270, 315];
      const colors = [
        '#ff4d00',
        '#9df200',
        '#ff007f',
        '#7517ff',
        '#00ffff',
        '#ffff00',
        '#ff4d00',
        '#9df200',
      ];
      const charSets = [
        ['%', '#', '*', '+'],
        ['0', '1', '0', '1'],
        ['A', 'S', 'C', 'I'],
        ['*', 'o', '+', '.'],
        ['#', '=', '-', '+'],
        ['@', 'X', 'O', '%'],
        ['O', 'R', 'B', 'I'],
        ['S', 'I', 'G', 'N']
      ];
      return {
        angle: (angles[i] * Math.PI) / 180,
        speed: 0.006 + Math.random() * 0.008,
        radius: 12 + Math.random() * 8,
        orbitRadius: 170 + i * 14,
        color: colors[i],
        chars: charSets[i],
        x: 0,
        y: 0,
        baseOrbitRadius: 170 + i * 14,
      };
    });

    const getProfileOffset = (dy: number) => {
      if (dy > 45) return -25;
      if (dy > 28) return -12 + (dy - 28) * 1.6;
      if (dy > 18) return 8;
      if (dy > 6) return -7;
      if (dy > -6) return 12;
      if (dy > -16) return 28 - (dy + 16) * 1.6;
      if (dy > -38) return -12;
      return -22 - (dy + 38) * 0.8;
    };

    const handleResize = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      width = canvas.width = rect.width * devicePixelRatio;
      height = canvas.height = 540 * devicePixelRatio;
      canvas.style.width = '100%';
      canvas.style.height = '540px';
    };

    const draw = () => {
      time += 0.01;
      ctx.fillStyle = '#050826';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      let mx = mouse.x * devicePixelRatio;
      let my = mouse.y * devicePixelRatio;
      
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        mx = (mouse.x - rect.left) * devicePixelRatio;
        my = (mouse.y - rect.top) * devicePixelRatio;
      }

      orbiters.forEach(o => {
        o.angle += o.speed;
        
        let targetX = cx + Math.cos(o.angle) * o.orbitRadius;
        let targetY = cy + Math.sin(o.angle) * o.orbitRadius * 0.65;

        const dx = mx - targetX;
        const dy = my - targetY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 250) {
          const strength = (1 - dist / 250) * 45;
          targetX += (dx / dist) * strength;
          targetY += (dy / dist) * strength;
        }

        o.x = targetX;
        o.y = targetY;
      });

      const cols = 82;
      const rows = 36;
      const spacingX = width / cols;
      const spacingY = height / rows;

      ctx.font = `${Math.max(8, Math.floor(spacingX * 1.3))}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = c * spacingX + spacingX / 2;
          const py = r * spacingY + spacingY / 2;

          let char = ' ';
          let color = '#1a1a24';

          let insideOrbiter = false;
          for (let i = 0; i < orbiters.length; i++) {
            const o = orbiters[i];
            const dx = px - o.x;
            const dy = py - o.y;
            if (dx * dx + dy * dy < o.radius * o.radius * devicePixelRatio * devicePixelRatio) {
              const charIndex = Math.floor((px * 0.1 + py * 0.1 + time * 5) % o.chars.length);
              char = o.chars[charIndex];
              color = o.color;
              insideOrbiter = true;
              break;
            }
          }

          if (!insideOrbiter) {
            const dx = px - cx;
            const dy = py - cy;
            const normalizedDist = Math.sqrt(dx * dx + (dy / 0.7) * (dy / 0.7));

            if (normalizedDist < 130 * devicePixelRatio) {
              const dyScale = dy / devicePixelRatio;
              const dxScale = dx / devicePixelRatio;
              const limitX = getProfileOffset(dyScale);

              if (dxScale < limitX) {
                char = Math.sin(px * 0.3) + Math.cos(py * 0.3) > 1.2 ? '.' : ' ';
                color = '#0b0c10';
              } else {
                const charSet = ['@', '#', '%', '*', '+', '=', '-', ':'];
                const charIndex = Math.floor((normalizedDist * 0.05 + time) % charSet.length);
                char = charSet[charIndex];
                color = '#1537ff';
              }
            } else {
              const noiseVal = Math.sin(px * 0.05) + Math.cos(py * 0.05) + Math.sin(time + px * 0.01);
              if (noiseVal > 1.45) {
                char = '.';
                color = '#252635';
              } else if (noiseVal > 1.68) {
                char = '+';
                color = '#1537ff33';
              }
            }
          }

          if (char !== ' ') {
            ctx.fillStyle = color;
            ctx.fillText(char, px, py);
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    handleResize();
    draw();

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mouse]);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMouse({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="ascii-field-container"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: '#030303',
        zIndex: 1,
        borderRadius: '8px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        pointerEvents: 'auto',
      }}
    >
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </div>
  );
};

interface CustomSticker {
  id: string;
  type: 'emoji' | 'sticker' | 'photo' | 'planet';
  content: string;
  x: number;
  y: number;
  rotate: number;
  scale: number;
}

const stickerPresets = [
  '🚀', '🎧', '🎨', '🎬', '🎮', '🎸', '📚', '🎤', '💡', '✨', '🔥', '👾', '🛸', '👽', '💿', '💾', '🛹', '🎱', '⚡️'
];

const badgePresets = [
  'FOCUS MODE', 'BETA BABY', 'COFFEE > CODE', 'SHIP IT', 'GOOD VIBES ONLY', 'KEEP GOING', 'DEMO DAY', 'Y2K COMPLIANT', 'ORBIT INJECT'
];

const planetStyles: Record<string, { name: string; desc: string; style: React.CSSProperties; moons: boolean }> = {
  builder: {
    name: 'Builder',
    desc: 'Tech grids & code',
    moons: true,
    style: {
      background: 'repeating-linear-gradient(45deg, #050505 0px, #050505 4px, #9df200 4px, #9df200 8px)',
      border: '3px solid #050505',
      borderRadius: '50%',
      boxShadow: '0 0 15px #9df200',
    }
  },
  manager: {
    name: 'Committee Manager',
    desc: 'Structured glass network',
    moons: false,
    style: {
      background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.2), rgba(21, 55, 255, 0.8))',
      border: '2px solid rgba(255, 255, 255, 0.4)',
      backdropFilter: 'blur(4px)',
      borderRadius: '50%',
      boxShadow: '0 0 20px rgba(21, 55, 255, 0.6)',
    }
  },
  influencer: {
    name: 'Influencer',
    desc: 'Iridescent bubble',
    moons: true,
    style: {
      background: 'linear-gradient(135deg, #ff007f 0%, #7517ff 50%, #00ffff 100%)',
      border: '2px solid #fff',
      borderRadius: '50%',
      boxShadow: '0 0 25px rgba(255, 0, 127, 0.7)',
    }
  },
  planner: {
    name: 'Event Planner',
    desc: 'Solar flare orange',
    moons: false,
    style: {
      background: 'radial-gradient(circle at 50% 50%, #fff 0%, #ff4d00 50%, #7d1500 100%)',
      border: '3px solid #050505',
      borderRadius: '50%',
      boxShadow: '0 0 30px #ff4d00',
    }
  },
  researcher: {
    name: 'Researcher',
    desc: 'Digital purple matrix',
    moons: true,
    style: {
      background: 'repeating-radial-gradient(circle, #7517ff 0px, #050505 10px)',
      border: '2px solid #7517ff',
      borderRadius: '50%',
      boxShadow: '0 0 20px #7517ff',
    }
  }
};

const planetPresets = [
  { id: 'builder', name: 'Builder', emoji: '🟢' },
  { id: 'manager', name: 'Manager', emoji: '🔵' },
  { id: 'influencer', name: 'Influencer', emoji: '🌸' },
  { id: 'planner', name: 'Planner', emoji: '🔥' },
  { id: 'researcher', name: 'Researcher', emoji: '🟣' },
];

const renderCardPlanet = (planetId: string, textColor: string) => {
  if (planetId === 'builder') {
    return (
      <div className="card-planet builder-planet" style={{ borderColor: textColor }}>
        <div className="builder-rings" />
        <div className="builder-core" />
        <div className="builder-moon" />
      </div>
    );
  }
  if (planetId === 'manager') {
    return (
      <div className="card-planet manager-planet" style={{ borderColor: textColor }}>
        <div className="manager-core">
          <svg className="constellation-svg" viewBox="0 0 100 100" style={{ width: '100%', height: '100%', color: textColor }}>
            <line x1="25" y1="30" x2="50" y2="20" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
            <line x1="50" y1="20" x2="75" y2="35" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
            <line x1="75" y1="35" x2="60" y2="70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
            <line x1="60" y1="70" x2="30" y2="65" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
            <line x1="30" y1="65" x2="25" y2="30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
            <line x1="25" y1="30" x2="50" y2="55" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
            <line x1="75" y1="35" x2="50" y2="55" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
            <line x1="60" y1="70" x2="50" y2="55" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
            
            <circle cx="25" cy="30" r="4" fill="currentColor" />
            <circle cx="50" cy="20" r="5" fill="#9df200" />
            <circle cx="75" cy="35" r="4" fill="currentColor" />
            <circle cx="60" cy="70" r="5" fill="#ff4d00" />
            <circle cx="30" cy="65" r="4" fill="currentColor" />
            <circle cx="50" cy="55" r="6" fill="#1537ff" />
          </svg>
        </div>
      </div>
    );
  }
  if (planetId === 'influencer') {
    return (
      <div className="card-planet influencer-planet" style={{ borderColor: textColor }}>
        <div className="influencer-core" />
        <div className="influencer-shine" />
      </div>
    );
  }
  if (planetId === 'planner') {
    return (
      <div className="card-planet planner-planet" style={{ borderColor: textColor }}>
        <div className="planner-core">
          <div className="crater cr1" />
          <div className="crater cr2" />
          <div className="crater cr3" />
          <div className="crater cr4" />
        </div>
        <div className="planner-flare" />
      </div>
    );
  }
  if (planetId === 'researcher') {
    return (
      <div className="card-planet researcher-planet" style={{ borderColor: textColor }}>
        <div className="researcher-rings">
          <div className="ring-inner">
            <span className="bin-char" style={{ color: textColor }}>0</span>
            <span className="bin-char" style={{ color: textColor }}>1</span>
            <span className="bin-char" style={{ color: textColor }}>0</span>
            <span className="bin-char" style={{ color: textColor }}>1</span>
          </div>
        </div>
        <div className="researcher-core" />
      </div>
    );
  }
  return null;
};

const IdentityPlayground = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [activeStickerId, setActiveStickerId] = useState<string | null>(null);
  const [draggingStickerId, setDraggingStickerId] = useState<string | null>(null);
  const [customTextSticker, setCustomTextSticker] = useState('');
  const [holoAngle, setHoloAngle] = useState(135);

  const [card, setCard] = useState({
    handle: profiles[0].handle,
    role: profiles[0].role,
    company: profiles[0].company,
    club: profiles[0].club,
    mission: profiles[0].mission,
    city: profiles[0].city,
    style: profiles[0].style as 'acid' | 'chrome' | 'glass' | 'orange' | 'dark' | 'holo' | 'gold' | 'copper' | 'steel',
    fontFamily: 'Impact',
    fontSize: 1,
    textColor: profiles[0].style === 'acid' || profiles[0].style === 'orange' ? '#050505' : '#f4f0df',
    tags: [...profiles[0].tags],
    socials: [...profiles[0].socials],
    planet: 'builder' as 'builder' | 'manager' | 'influencer' | 'planner' | 'researcher',
    stickers: [
      { id: 'st-0', type: 'sticker', content: 'FOCUS MODE', x: 70, y: 76, rotate: -12, scale: 1 },
      { id: 'st-1', type: 'emoji', content: '🚀', x: 15, y: 32, rotate: 15, scale: 1.25 },
      { id: 'st-2', type: 'emoji', content: '🎧', x: 74, y: 38, rotate: -22, scale: 1.1 },
    ] as CustomSticker[]
  });

  const loadPreset = (idx: number) => {
    setSelectedPreset(idx);
    const p = profiles[idx];
    
    let initialStickers: CustomSticker[] = [];
    if (idx === 0) {
      initialStickers = [
        { id: 'st-0', type: 'sticker', content: 'FOCUS MODE', x: 70, y: 76, rotate: -12, scale: 1 },
        { id: 'st-1', type: 'emoji', content: '🚀', x: 15, y: 32, rotate: 15, scale: 1.25 },
        { id: 'st-2', type: 'emoji', content: '🎧', x: 74, y: 38, rotate: -22, scale: 1.1 },
      ];
    } else if (idx === 1) {
      initialStickers = [
        { id: 'st-0', type: 'emoji', content: '🎨', x: 74, y: 76, rotate: 10, scale: 1.2 },
        { id: 'st-1', type: 'sticker', content: 'SMILE', x: 20, y: 30, rotate: -10, scale: 1 },
        { id: 'st-2', type: 'sticker', content: 'CHROME', x: 70, y: 20, rotate: 18, scale: 1.05 },
      ];
    } else if (idx === 2) {
      initialStickers = [
        { id: 'st-0', type: 'sticker', content: '⌘', x: 15, y: 76, rotate: -8, scale: 1.15 },
        { id: 'st-1', type: 'sticker', content: 'COFFEE > CODE', x: 65, y: 74, rotate: 8, scale: 1 },
        { id: 'st-2', type: 'sticker', content: 'SHIP IT', x: 74, y: 22, rotate: -15, scale: 1 },
      ];
    } else if (idx === 3) {
      initialStickers = [
        { id: 'st-0', type: 'sticker', content: 'GOOD VIBES ONLY', x: 65, y: 76, rotate: -5, scale: 1.1 },
        { id: 'st-1', type: 'emoji', content: '🎤', x: 15, y: 34, rotate: 22, scale: 1.3 },
      ];
    } else {
      initialStickers = [
        { id: 'st-0', type: 'sticker', content: 'KEEP GOING', x: 15, y: 76, rotate: -12, scale: 1.05 },
        { id: 'st-1', type: 'sticker', content: 'DEMO DAY', x: 70, y: 78, rotate: 15, scale: 1 },
        { id: 'st-2', type: 'emoji', content: '📚', x: 72, y: 24, rotate: -8, scale: 1.2 },
      ];
    }

    const initialPlanets: Array<'builder' | 'influencer' | 'researcher' | 'planner' | 'manager'> = [
      'builder', 'influencer', 'researcher', 'planner', 'manager'
    ];
    const pPlanet = initialPlanets[idx] || 'builder';

    setCard({
      handle: p.handle,
      role: p.role,
      company: p.company,
      club: p.club,
      mission: p.mission,
      city: p.city,
      style: p.style as any,
      fontFamily: idx === 2 ? 'Courier New' : idx === 4 ? 'Georgia' : 'Impact',
      fontSize: 1,
      textColor: p.style === 'acid' || p.style === 'orange' ? '#050505' : '#f4f0df',
      tags: [...p.tags],
      socials: [...p.socials],
      stickers: initialStickers,
      planet: pPlanet
    });
    setActiveStickerId(null);
  };

  const handleInputChange = (field: string, value: string) => {
    setCard(prev => ({ ...prev, [field]: value }));
  };

  const handleTagChange = (index: number, value: string) => {
    setCard(prev => {
      const newTags = [...prev.tags];
      newTags[index] = value;
      return { ...prev, tags: newTags };
    });
  };

  const addEmojiSticker = (emoji: string) => {
    const newSticker: CustomSticker = {
      id: `emoji-${Date.now()}`,
      type: 'emoji',
      content: emoji,
      x: 45 + Math.random() * 10,
      y: 45 + Math.random() * 10,
      rotate: -15 + Math.random() * 30,
      scale: 1
    };
    setCard(prev => ({ ...prev, stickers: [...prev.stickers, newSticker] }));
    setActiveStickerId(newSticker.id);
  };

  const addPlanetSticker = (planetType: string) => {
    const newSticker: CustomSticker = {
      id: `planet-${Date.now()}`,
      type: 'planet',
      content: planetType,
      x: 50,
      y: 50,
      rotate: 0,
      scale: 1.2
    };
    setCard(prev => ({ ...prev, stickers: [...prev.stickers, newSticker] }));
    setActiveStickerId(newSticker.id);
  };

  const addBadgeSticker = (text: string) => {
    if (!text.trim()) return;
    const newSticker: CustomSticker = {
      id: `badge-${Date.now()}`,
      type: 'sticker',
      content: text.toUpperCase(),
      x: 40 + Math.random() * 20,
      y: 40 + Math.random() * 20,
      rotate: -10 + Math.random() * 20,
      scale: 1
    };
    setCard(prev => ({ ...prev, stickers: [...prev.stickers, newSticker] }));
    setActiveStickerId(newSticker.id);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const src = uploadEvent.target?.result as string;
        const newSticker: CustomSticker = {
          id: `photo-${Date.now()}`,
          type: 'photo',
          content: src,
          x: 35 + Math.random() * 30,
          y: 35 + Math.random() * 30,
          rotate: -5 + Math.random() * 10,
          scale: 1
        };
        setCard(prev => ({ ...prev, stickers: [...prev.stickers, newSticker] }));
        setActiveStickerId(newSticker.id);
      };
      reader.readAsDataURL(file);
    }
  };

  const startDrag = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setActiveStickerId(id);
    setDraggingStickerId(id);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (card.style === 'holo' && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const angle = Math.floor((Math.atan2(dy, dx) * 180) / Math.PI) + 180;
      setHoloAngle(angle);
    }

    if (!draggingStickerId || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const clampedX = Math.max(0, Math.min(100, x));
    const clampedY = Math.max(0, Math.min(100, y));

    setCard(prev => ({
      ...prev,
      stickers: prev.stickers.map(s =>
        s.id === draggingStickerId ? { ...s, x: clampedX, y: clampedY } : s
      )
    }));
  };

  const stopDrag = () => {
    setDraggingStickerId(null);
  };

  const updateActiveSticker = (field: 'rotate' | 'scale', value: number) => {
    if (!activeStickerId) return;
    setCard(prev => ({
      ...prev,
      stickers: prev.stickers.map(s =>
        s.id === activeStickerId ? { ...s, [field]: value } : s
      )
    }));
  };

  const deleteActiveSticker = () => {
    if (!activeStickerId) return;
    setCard(prev => ({
      ...prev,
      stickers: prev.stickers.filter(s => s.id !== activeStickerId)
    }));
    setActiveStickerId(null);
  };

  const clearAllStickers = () => {
    setCard(prev => ({ ...prev, stickers: [] }));
    setActiveStickerId(null);
  };

  const activeSticker = card.stickers.find(s => s.id === activeStickerId);

  return (
    <div className="identity-playground">
      <div className="customizer-panel">
        <div className="customizer-section">
          <h3>1. Choose Base Profile</h3>
          <div className="style-grid">
            {profiles.map((p, i) => (
              <button
                key={p.handle}
                className={`style-btn ${selectedPreset === i ? 'active' : ''}`}
                onClick={() => loadPreset(i)}
              >
                {p.handle}
              </button>
            ))}
          </div>
        </div>

        <div className="customizer-section">
          <h3>2. Name & Details Type</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <div>
              <label style={{ fontSize: '9px', color: '#999', textTransform: 'uppercase' }}>Handle</label>
              <input
                type="text"
                className="editable-input"
                style={{ padding: '6px', fontSize: '11px' }}
                value={card.handle}
                onChange={e => handleInputChange('handle', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '9px', color: '#999', textTransform: 'uppercase' }}>Role</label>
              <input
                type="text"
                className="editable-input"
                style={{ padding: '6px', fontSize: '11px' }}
                value={card.role}
                onChange={e => handleInputChange('role', e.target.value)}
              />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '6px' }}>
            <div>
              <label style={{ fontSize: '9px', color: '#999', textTransform: 'uppercase' }}>Company</label>
              <input
                type="text"
                className="editable-input"
                style={{ padding: '6px', fontSize: '11px' }}
                value={card.company}
                onChange={e => handleInputChange('company', e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '9px', color: '#999', textTransform: 'uppercase' }}>Club</label>
              <input
                type="text"
                className="editable-input"
                style={{ padding: '6px', fontSize: '11px' }}
                value={card.club}
                onChange={e => handleInputChange('club', e.target.value)}
              />
            </div>
          </div>
          <div style={{ marginTop: '6px' }}>
            <label style={{ fontSize: '9px', color: '#999', textTransform: 'uppercase' }}>Mission Statement</label>
            <textarea
              className="editable-input"
              rows={2}
              style={{ padding: '6px', fontSize: '11px', resize: 'none' }}
              value={card.mission}
              onChange={e => handleInputChange('mission', e.target.value)}
            />
          </div>
        </div>

        <div className="customizer-section">
          <h3>3. Background Style</h3>
          <div className="style-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {(['acid', 'chrome', 'glass', 'orange', 'dark', 'holo', 'gold', 'copper', 'steel'] as const).map(style => (
              <button
                key={style}
                className={`style-btn ${card.style === style ? 'active' : ''}`}
                onClick={() => setCard(prev => ({
                  ...prev,
                  style,
                  textColor: style === 'acid' || style === 'orange' || style === 'holo' || style === 'gold' || style === 'copper' ? '#050505' : '#f4f0df'
                }))}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="customizer-section">
          <h3>4. Fonts & Colors</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '10px', textTransform: 'uppercase', color: '#999', display: 'block', marginBottom: '4px' }}>Font Family</label>
              <select
                className="editable-input"
                style={{ padding: '6px', fontSize: '12px' }}
                value={card.fontFamily}
                onChange={e => setCard(prev => ({ ...prev, fontFamily: e.target.value }))}
              >
                <option value="Impact">Impact (Heavy Y2K)</option>
                <option value="'Press Start 2P'">Press Start 2P (Pixel)</option>
                <option value="Orbitron">Orbitron (Sci-Fi)</option>
                <option value="'Space Mono'">Space Mono</option>
                <option value="Syne">Syne (Modern Bold)</option>
                <option value="Courier New">Monospace</option>
                <option value="Georgia">Georgia (Editorial)</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '10px', textTransform: 'uppercase', color: '#999', display: 'block', marginBottom: '4px' }}>Text Color</label>
              <select
                className="editable-input"
                style={{ padding: '6px', fontSize: '12px' }}
                value={card.textColor}
                onChange={e => setCard(prev => ({ ...prev, textColor: e.target.value }))}
              >
                <option value="#050505">Black</option>
                <option value="#f4f0df">Bone White</option>
                <option value="#9df200">Acid Green</option>
                <option value="#1537ff">Electric Blue</option>
                <option value="#ff4d00">Neon Orange</option>
                <option value="#7517ff">Neon Purple</option>
              </select>
            </div>
          </div>
        </div>
        <div className="customizer-section">
          <h3>5. Select Center Planet</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {planetPresets.map(planet => (
              <button
                key={planet.id}
                className={`preset-sticker-btn ${card.planet === planet.id ? 'active' : ''}`}
                style={{
                  padding: '8px 12px',
                  fontSize: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  border: card.planet === planet.id ? '2px solid var(--orbit-pulse)' : '1px solid currentColor',
                  background: card.planet === planet.id ? 'rgba(255,255,255,0.1)' : 'transparent'
                }}
                onClick={() => setCard(prev => ({ ...prev, planet: planet.id as any }))}
              >
                <span>{planet.emoji}</span> {planet.name}
              </button>
            ))}
          </div>
        </div>

        <div className="customizer-section">
          <h3>6. Manage Tags</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '8px' }}>
            {card.tags.map((tag, tIdx) => (
              <span key={tIdx} className="preset-sticker-btn" style={{ fontSize: '10px', padding: '3px 8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                #{tag}
                <button
                  type="button"
                  style={{ background: 'transparent', border: 'none', color: '#ee1d38', cursor: 'pointer', fontWeight: 'bold', fontSize: '10px', padding: 0 }}
                  onClick={() => {
                    setCard(prev => ({
                      ...prev,
                      tags: prev.tags.filter((_, i) => i !== tIdx)
                    }));
                  }}
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              id="new-tag-input"
              placeholder="NEW TAG..."
              className="editable-input"
              style={{ fontSize: '11px', flex: 1 }}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  const val = (e.target as HTMLInputElement).value.trim().replace(/^#/, '');
                  if (val && !card.tags.includes(val)) {
                    setCard(prev => ({ ...prev, tags: [...prev.tags, val] }));
                    (e.target as HTMLInputElement).value = '';
                  }
                }
              }}
            />
            <button
              type="button"
              className="style-btn"
              style={{ paddingInline: '12px', fontSize: '10px' }}
              onClick={() => {
                const input = document.getElementById('new-tag-input') as HTMLInputElement;
                const val = input?.value.trim().replace(/^#/, '');
                if (val && !card.tags.includes(val)) {
                  setCard(prev => ({ ...prev, tags: [...prev.tags, val] }));
                  if (input) input.value = '';
                }
              }}
            >
              ADD
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
            {['ai', 'web3', 'hacks', 'running', 'ambient', 'devops', 'founder', 'curator', 'growth'].map(t => (
              <button
                key={t}
                type="button"
                className="sticker-item-btn"
                style={{ fontSize: '9px', padding: '2px 5px', width: 'auto', height: 'auto' }}
                onClick={() => {
                  if (!card.tags.includes(t)) {
                    setCard(prev => ({ ...prev, tags: [...prev.tags, t] }));
                  }
                }}
              >
                +{t}
              </button>
            ))}
          </div>
        </div>

        <div className="customizer-section">
          <h3>7. Add Stickers & Badges</h3>
          <div className="sticker-grid">
            {stickerPresets.map(emoji => (
              <button
                key={emoji}
                className="sticker-item-btn"
                onClick={() => addEmojiSticker(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '8px' }}>
            {badgePresets.map(badge => (
              <button
                key={badge}
                className="preset-sticker-btn"
                onClick={() => addBadgeSticker(badge)}
              >
                {badge}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
            <input
              type="text"
              placeholder="TYPE CUSTOM BADGE..."
              className="editable-input"
              style={{ fontSize: '11px', flex: 1 }}
              value={customTextSticker}
              onChange={e => setCustomTextSticker(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  addBadgeSticker(customTextSticker);
                  setCustomTextSticker('');
                }
              }}
            />
            <button
              className="style-btn"
              style={{ paddingInline: '12px', fontSize: '10px' }}
              onClick={() => {
                addBadgeSticker(customTextSticker);
                setCustomTextSticker('');
              }}
            >
              ADD
            </button>
          </div>
        </div>

        <div className="customizer-section">
          <h3>8. Attach Photo</h3>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handlePhotoUpload}
            />
            <button
              className="style-btn"
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} /> CHOOSE PHOTO FILE
            </button>
            <button
              className="style-btn"
              style={{ color: '#ee1d38', borderColor: 'rgba(238,29,56,0.3)', background: 'transparent' }}
              onClick={clearAllStickers}
            >
              CLEAR
            </button>
          </div>
        </div>

        {activeSticker && (
          <div className="active-sticker-controls">
            <div style={{ display: 'flex', justifycontent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '10px', fontWeight: '900', color: 'var(--orbit-pulse)' }}>
                ACTIVE STICKER: {activeSticker.type.toUpperCase()}
              </span>
              <button
                style={{ background: 'transparent', border: 'none', color: '#ee1d38', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}
                onClick={deleteActiveSticker}
              >
                <Trash2 size={12} /> REMOVE
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '6px' }}>
              <div>
                <label style={{ fontSize: '9px', textTransform: 'uppercase', color: '#ccc', display: 'block', marginBottom: '2px' }}>
                  Scale: {activeSticker.scale.toFixed(2)}x
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.05"
                  style={{ width: '100%', accentColor: 'var(--orbit-pulse)' }}
                  value={activeSticker.scale}
                  onChange={e => updateActiveSticker('scale', parseFloat(e.target.value))}
                />
              </div>
              <div>
                <label style={{ fontSize: '9px', textTransform: 'uppercase', color: '#ccc', display: 'block', marginBottom: '2px' }}>
                  Rotate: {activeSticker.rotate}°
                </label>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  step="5"
                  style={{ width: '100%', accentColor: 'var(--orbit-pulse)' }}
                  value={activeSticker.rotate}
                  onChange={e => updateActiveSticker('rotate', parseInt(e.target.value))}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div
        className="playground-card-container"
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
      >
        <article
          ref={cardRef}
          className={`profile-artifact ${card.style}`}
          style={{
            ['--holo-angle' as string]: `${holoAngle}deg`,
            fontFamily: card.fontFamily,
            color: card.textColor,
            borderWidth: card.style === 'glass' ? '1px' : '3px',
            borderColor: card.style === 'glass' ? 'rgba(255,255,255,0.15)' : 'currentColor',
            transform: 'none',
            boxShadow: card.style === 'glass' ? 'none' : card.style === 'dark' ? '0 0 30px rgba(117, 23, 255, 0.35)' : '10px 10px 0 rgba(0,0,0,0.5)',
            userSelect: 'none',
          }}
        >
          {card.style === 'glass' && (
            <div className="glass-blobs">
              <div className="glass-blob glass-blob-1" />
              <div className="glass-blob glass-blob-2" />
              <div className="glass-blob glass-blob-3" />
            </div>
          )}
          <div className="artifact-noise" style={{ opacity: card.style === 'glass' ? 0.08 : 0.3 }} />
          
          <header>
            <div style={{ zIndex: 2 }}>
              <strong>
                <input
                  type="text"
                  className="editable-input"
                  style={{ fontSize: '24px', fontWeight: '900', border: 'none', background: 'transparent', width: '200px' }}
                  value={card.handle}
                  onChange={e => handleInputChange('handle', e.target.value)}
                />
              </strong>
              <span>
                <input
                  type="text"
                  className="editable-input"
                  style={{ fontSize: '12px', border: 'none', background: 'transparent', width: '200px' }}
                  value={card.role}
                  onChange={e => handleInputChange('role', e.target.value)}
                />
              </span>
            </div>
            <b style={{ zIndex: 2 }}>00{selectedPreset + 1}</b>
          </header>

          <div className="portrait planet-portrait" style={{ zIndex: 1, borderColor: card.textColor, overflow: 'visible', background: 'transparent', boxShadow: 'none' }}>
            {renderCardPlanet(card.planet, card.textColor)}
          </div>

          <div className="profile-meta" style={{ zIndex: 2 }}>
            <span>
              <input
                type="text"
                className="editable-input"
                style={{ fontSize: '10px', border: 'none', background: 'transparent', textAlign: 'right' }}
                value={card.company}
                onChange={e => handleInputChange('company', e.target.value)}
              />
            </span>
            <span>
              <input
                type="text"
                className="editable-input"
                style={{ fontSize: '10px', border: 'none', background: 'transparent', textAlign: 'right' }}
                value={card.club}
                onChange={e => handleInputChange('club', e.target.value)}
              />
            </span>
          </div>

          <p className="mission" style={{ zIndex: 2, fontSize: '20px', lineHeight: '0.96' }}>
            <textarea
              className="editable-input"
              rows={2}
              style={{ fontSize: '20px', fontWeight: '900', border: 'none', background: 'transparent', resize: 'none', lineHeight: '0.98', textAlign: 'right' }}
              value={card.mission}
              onChange={e => handleInputChange('mission', e.target.value)}
            />
          </p>

          <div className="location" style={{ zIndex: 2, background: card.textColor, color: card.style === 'glass' ? '#000' : 'var(--orbit-bg)' }}>
            <MapPin size={12} />
            <input
              type="text"
              style={{ border: 'none', background: 'transparent', color: 'inherit', fontSize: '11px', fontWeight: '900', width: '90px', padding: 0 }}
              value={card.city}
              onChange={e => handleInputChange('city', e.target.value)}
            />
          </div>

          <div className="tag-cloud" style={{ zIndex: 2 }}>
            {card.tags.map((tag, tIdx) => (
              <span key={tIdx} style={{ padding: '2px 8px', fontSize: '11px' }}>
                #
                <input
                  type="text"
                  style={{ border: 'none', background: 'transparent', color: 'inherit', fontSize: '11px', fontWeight: '800', width: '55px', padding: 0 }}
                  value={tag}
                  onChange={e => handleTagChange(tIdx, e.target.value)}
                />
              </span>
            ))}
          </div>

          <div className="social-strip" style={{ zIndex: 2 }}>
            {card.socials.map(social => (
              <span key={social} style={{ fontSize: '9px', padding: '4px 2px' }}>{social}</span>
            ))}
          </div>

          {card.stickers.map(sticker => (
            <div
              key={sticker.id}
              className={`draggable-sticker ${activeStickerId === sticker.id ? 'active-sticker' : ''}`}
              style={{
                left: `${sticker.x}%`,
                top: `${sticker.y}%`,
                transform: `translate(-50%, -50%) rotate(${sticker.rotate}deg) scale(${sticker.scale})`,
              }}
              onMouseDown={e => startDrag(e, sticker.id)}
            >
              {sticker.type === 'emoji' && (
                <span className="draggable-sticker-emoji">{sticker.content}</span>
              )}
              {sticker.type === 'sticker' && (
                <div className="draggable-sticker-badge">{sticker.content}</div>
              )}
              {sticker.type === 'photo' && (
                <img src={sticker.content} className="draggable-sticker-photo" alt="Custom draggable" style={{ pointerEvents: 'none' }} />
              )}
              {sticker.type === 'planet' && (
                <div style={{ position: 'relative', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                  <div style={{
                    position: 'absolute',
                    width: '74px',
                    height: '16px',
                    border: '3px solid currentColor',
                    borderRadius: '50%',
                    transform: 'rotate(-15deg)',
                    zIndex: 1,
                  }} />
                  <div style={{
                    width: '44px',
                    height: '44px',
                    zIndex: 2,
                    ...planetStyles[sticker.content]?.style
                  }} />
                  {planetStyles[sticker.content]?.moons && (
                    <div style={{
                      position: 'absolute',
                      width: '8px',
                      height: '8px',
                      background: 'currentColor',
                      borderRadius: '50%',
                      animation: 'spin 4s linear infinite',
                      transformOrigin: '25px 25px',
                      zIndex: 3,
                    }} />
                  )}
                </div>
              )}
            </div>
          ))}
        </article>
      </div>
    </div>
  );
};

const OffWhiteCoverArt = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    containerRef.current.style.setProperty('--mouse-x', x.toString());
    containerRef.current.style.setProperty('--mouse-y', y.toString());
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty('--mouse-x', '0');
    containerRef.current.style.setProperty('--mouse-y', '0');
  };

  // Define 8 distinct orbiting planets with different styles matching the image - Widely spaced
  const planets = useMemo(() => [
    { id: 1, size: 42, style: { background: 'radial-gradient(circle at 35% 35%, #ffd000 0%, #ff4d00 60%, #7d1500 100%)', boxShadow: '0 0 15px rgba(255, 77, 0, 0.6)' } },
    { id: 2, size: 50, style: { background: 'linear-gradient(135deg, #ff007f 0%, #7517ff 100%)', boxShadow: '0 0 12px rgba(255, 0, 127, 0.4)' } },
    { id: 3, size: 46, style: { background: 'repeating-radial-gradient(circle, #222 0px, #222 2px, #050505 2px, #050505 4px)', border: '2px solid #ffffff', boxShadow: '0 0 15px rgba(255, 255, 255, 0.4)' } },
    { id: 4, size: 58, style: { background: 'linear-gradient(135deg, #ffff00 0%, #ff4d00 100%)', color: '#050505', boxShadow: '0 0 18px rgba(255, 208, 0, 0.5)' } },
    { id: 5, size: 48, style: { background: 'linear-gradient(135deg, #00ffff 0%, #ff007f 50%, #ffff00 100%)', boxShadow: '0 0 15px rgba(0, 255, 255, 0.5)' } },
    { id: 6, size: 48, style: { background: 'transparent' } },
    { id: 7, size: 52, style: { background: 'conic-gradient(#ffffff 0.25turn, #050505 0.25turn 0.5turn, #ffffff 0.5turn 0.75turn, #050505 0.75turn)', boxShadow: '0 0 10px rgba(255, 255, 255, 0.3)' } },
    { id: 8, size: 48, style: { background: 'radial-gradient(circle, #050505 20%, #ff007f 100%)', border: '2px dashed #00ffff', boxShadow: '0 0 15px rgba(0, 255, 255, 0.5)' } }
  ], []);

  // 80 Twinkling stars
  const stars = useMemo(() => Array.from({ length: 80 }, (_, i) => {
    const seedX = Math.sin(i * 12.3) * 1000;
    const seedY = Math.cos(i * 37.1) * 1000;
    const randX = Math.floor(((seedX - Math.floor(seedX)) * 96) + 2);
    const randY = Math.floor(((seedY - Math.floor(seedY)) * 96) + 2);
    const randSize = Math.floor((Math.sin(i * 82.5) * 5) + 11);
    const delay = ((i * 0.12) % 2).toFixed(2);
    return { id: i, top: `${randY}%`, left: `${randX}%`, size: randSize, delay: `${delay}s` };
  }), []);

  return (
    <div className="cyber-visualizer-window">
      <div className="window-titlebar">
        <span>SIGNAL_MAPPER_v2.0.EXE</span>
        <div className="window-controls">
          <div className="window-dot" />
          <div className="window-dot" />
          <div className="window-dot" />
        </div>
      </div>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="cover-art-container"
      >
        <div className="cover-art-grid-overlay" />

        {/* Twinkling Stars */}
        {stars.map(s => (
          <svg
            key={s.id}
            className="star-element"
            viewBox="0 0 24 24"
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
              position: 'absolute',
              zIndex: 1,
            }}
          >
            <path
              d="M12,2 L14.5,9.5 L22,12 L14.5,14.5 L12,22 L9.5,14.5 L2,12 L9.5,9.5 Z"
              fill="currentColor"
            />
          </svg>
        ))}
        
        {/* Core circle frame with profile (removed visual art words inside) */}
        <div className="cover-art-circle">
          {/* Head profile SVG - smooth anonymous placeholder profile */}
          <svg className="silhouette-svg" viewBox="0 0 100 100">
            <circle cx="50" cy="35" r="18" fill="#050505" />
            <path
              d="M 20,82 
               C 20,64 32,54 50,54 
               C 68,54 80,64 80,82 
               C 80,85 80,88 80,92 
               L 20,92 Z"
              fill="#050505"
            />
          </svg>
        </div>

        {/* Orbiting planets */}
        {planets.map(p => (
          <div
            key={p.id}
            className={`orbiting-planet-wrapper orbiting-planet-wrapper-${p.id}`}
            style={{ ['--planet-size' as string]: `${p.size}px` }}
          >
            <div className={`orbiting-planet-element planet-type-${p.id}`}>
              <div className="planet-inner-body" style={p.style}>
                {p.id === 2 && <div className="saturn-ring-element" />}
                {p.id === 3 && <div className="vinyl-center-hole" />}
                {p.id === 4 && <span className="starburst-symbol">✦</span>}
                {p.id === 6 && <div className="wireframe-lines" />}
                {p.id === 8 && <div className="crosshair-lines" />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const RetroTvScreen = ({ type }: { type: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame = 0;
    let time = 0;

    const draw = () => {
      time += 0.05;
      const w = canvas.width;
      const h = canvas.height;

      if (type === 1) {
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#9df20033';
        ctx.lineWidth = 1;
        const gridOffset = (time * 10) % 25;
        for (let y = 0; y < h; y += 25) {
          ctx.beginPath();
          ctx.moveTo(0, y + gridOffset);
          ctx.lineTo(w, y + gridOffset);
          ctx.stroke();
        }

        ctx.fillStyle = '#9df200';
        ctx.strokeStyle = '#9df200';
        ctx.lineWidth = 2;
        const rx = w / 2;
        const ry = h * 0.55;
        const bounce = Math.sin(time * 2) * 3;
        
        ctx.beginPath();
        ctx.arc(rx, ry - 24 + bounce, 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(rx, ry - 20 + bounce);
        ctx.lineTo(rx - 2, ry - 6 + bounce);
        ctx.stroke();
        
        const legSwing = Math.sin(time * 2);
        ctx.beginPath();
        ctx.moveTo(rx - 2, ry - 6 + bounce);
        ctx.lineTo(rx - 8 + legSwing * 6, ry + 8);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(rx - 2, ry - 6 + bounce);
        ctx.lineTo(rx + 4 - legSwing * 6, ry + 8);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(rx, ry - 16 + bounce);
        ctx.lineTo(rx + 8 - legSwing * 4, ry - 8 + bounce);
        ctx.stroke();

        ctx.font = '8px "Space Mono", monospace';
        ctx.fillText(`pace: 4'18"`, 10, 15);
        ctx.fillText(`bpm: 142`, 10, 26);
        ctx.font = '900 8px monospace';
        ctx.fillText('RUNNING_CLUB', 10, h - 8);

      } else if (type === 2) {
        ctx.fillStyle = '#0a192f';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#64ffda';
        ctx.font = '6px "Press Start 2P", monospace';
        const lines = [
          'npm run dev',
          'compiler ready',
          'Vite v5.4.19',
          'inject signal',
          'import react',
          'status: active',
        ];
        const scrollIndex = Math.floor(time * 0.2) % lines.length;
        for (let i = 0; i < 4; i++) {
          const lIdx = (scrollIndex + i) % lines.length;
          ctx.fillText(lines[lIdx], 10, 20 + i * 14);
        }

        ctx.strokeStyle = '#00ffff';
        ctx.lineWidth = 1;
        ctx.save();
        ctx.translate(w - 35, h / 2);
        ctx.rotate(time * 0.3);
        ctx.strokeRect(-12, -12, 24, 24);
        ctx.strokeRect(-6, -6, 12, 12);
        ctx.restore();

        ctx.fillStyle = '#00ffff';
        ctx.font = '900 7px monospace';
        ctx.fillText('BUILDING_LIVE', 10, h - 8);

      } else if (type === 3) {
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#7517ff88';
        ctx.font = '8px monospace';
        for (let x = 10; x < w; x += 16) {
          const y = (Math.sin(x + time * 2) * 0.5 + 0.5) * h;
          const char = String.fromCharCode(33 + Math.floor(Math.random() * 50));
          ctx.fillText(char, x, y);
        }

        ctx.fillStyle = '#ee1d38';
        ctx.font = '14px "Orbitron", sans-serif';
        const hours = '00';
        const mins = '42';
        const secs = Math.floor(60 - (time * 2) % 60).toString().padStart(2, '0');
        ctx.fillText(`${hours}:${mins}:${secs}`, 18, h / 2 + 5);

        ctx.font = '900 7px monospace';
        ctx.fillText('HACKATHON_CLOCK', 10, h - 8);

      } else if (type === 4) {
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#ff007f');
        grad.addColorStop(1, '#ff8c00');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#fffa65';
        ctx.beginPath();
        ctx.arc(w / 2, h * 0.52, 22, 0, Math.PI, true);
        ctx.fill();

        ctx.strokeStyle = '#050505';
        ctx.lineWidth = 1;
        const horizon = h * 0.52;
        ctx.beginPath();
        ctx.moveTo(0, horizon);
        ctx.lineTo(w, horizon);
        ctx.stroke();

        const speed = (time * 8) % 20;
        for (let y = horizon; y < h; y += 8) {
          const targetY = y + speed * ( (y - horizon) / (h - horizon) );
          ctx.beginPath();
          ctx.moveTo(0, targetY);
          ctx.lineTo(w, targetY);
          ctx.stroke();
        }
        for (let x = -w; x < w * 2; x += 35) {
          ctx.beginPath();
          ctx.moveTo(w / 2, horizon);
          ctx.lineTo(x, h);
          ctx.stroke();
        }

        ctx.fillStyle = '#050505';
        ctx.font = '900 8px monospace';
        ctx.fillText('RETRO_ROADWAY', 10, 15);

      } else {
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#9df200';
        const chartCount = 5;
        for (let i = 0; i < chartCount; i++) {
          const barHeight = 15 + Math.sin(time + i * 1.5) * 15;
          ctx.fillRect(15 + i * 14, h - 25 - barHeight, 8, barHeight);
        }

        ctx.strokeStyle = '#9df200';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w - 28, h / 2 - 8, 11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w - 28, h / 2 - 8);
        ctx.lineTo(w - 28 + Math.cos(time) * 11, h / 2 - 8 + Math.sin(time) * 11);
        ctx.stroke();

        ctx.fillStyle = '#9df200';
        ctx.font = '8px monospace';
        const tickerMsg = 'ORBT +18.2%   SNFY +11.4%   PBL +45%   LIVE FEED  ';
        const msgLen = tickerMsg.length * 5;
        const scrollOffset = (time * 12) % msgLen;
        ctx.fillText(tickerMsg, 10 - scrollOffset, h - 8);
        ctx.fillText(tickerMsg, 10 - scrollOffset + msgLen, h - 8);
      }

      animFrame = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animFrame);
  }, [type]);

  return <canvas ref={canvasRef} className="crt-screen" width={180} height={110} />;
};

const RetroTvTower = () => (
  <section className="retro-tv-section">
    <div className="tv-stack-container">
      <div className="tv-antenna" aria-hidden>
        <div className="antenna-rod antenna-rod-1" />
        <div className="antenna-rod antenna-rod-2" />
      </div>
      {[1, 2, 3, 4, 5].map(id => (
        <article key={id} className={`crt-tv tv-${id}`}>
          <div className="crt-screen-wrapper">
            <div className="crt-glare" />
            <div className="crt-scanlines" />
            <RetroTvScreen type={id} />
          </div>
          <div className="crt-tv-controls">
            <div className="tv-dial" />
            <div className="tv-button" />
            <div className="tv-button" />
            <div className="tv-vent" />
          </div>
        </article>
      ))}
    </div>
    <div className="tv-copy-section">
      <span className="section-code">CRT STACK LIVE SIGNALS</span>
      <h2>BRAND SIGNAL STACK</h2>
      <p>Observe the multi-threaded transmission. Orbit aggregates running clubs, compiler builds, late-night hackathons, dynamic commutes, and pitch decks into a singular local signal field.</p>
    </div>
  </section>
);

export default OrbitLanding;
