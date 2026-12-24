import { useState, useEffect, useRef } from 'react';
import Footer from '../../components/Footer/Footer';
import carolingQrCode from '../../assets/images/caroling-qr-code.png';
import styles from './MerryChristmas.module.css';

const audioModules = import.meta.glob('../../assets/audio/namamasko-po-hehe.m4a', {
  eager: true,
  import: 'default',
});
const carolingAudio = audioModules['../../assets/audio/namamasko-po-hehe.m4a'] || null;

const GIFTS = [
  {
    id: 1,
    label: 'Red gift',
    variant: 'red',
    bow: {
      loop: '#f8fafc',
      shade: '#cbd5e1',
      tail: '#e2e8f0',
      knot: '#ffffff',
      stroke: '#cbd5e1',
    },
  },
  {
    id: 2,
    label: 'Blue gift',
    variant: 'blue',
    bow: {
      loop: '#f8fafc',
      shade: '#cbd5e1',
      tail: '#e2e8f0',
      knot: '#ffffff',
      stroke: '#cbd5e1',
    },
  },
  {
    id: 3,
    label: 'Yellow gift',
    variant: 'yellow',
    bow: {
      loop: '#dc2626',
      shade: '#b91c1c',
      tail: '#b91c1c',
      knot: '#ef4444',
      stroke: '#991b1b',
    },
  },
];

const SNOWFLAKES = [
  { id: 1, left: '6%', size: 6, duration: '11s', delay: '0s', opacity: 0.45 },
  { id: 2, left: '15%', size: 4, duration: '14s', delay: '-3s', opacity: 0.3 },
  { id: 3, left: '24%', size: 7, duration: '12s', delay: '-7s', opacity: 0.4 },
  { id: 4, left: '33%', size: 5, duration: '15s', delay: '-2s', opacity: 0.25 },
  { id: 5, left: '42%', size: 4, duration: '10s', delay: '-5s', opacity: 0.35 },
  { id: 6, left: '52%', size: 6, duration: '13s', delay: '-8s', opacity: 0.4 },
  { id: 7, left: '61%', size: 5, duration: '12s', delay: '-1s', opacity: 0.3 },
  { id: 8, left: '70%', size: 8, duration: '16s', delay: '-6s', opacity: 0.35 },
  { id: 9, left: '79%', size: 4, duration: '11s', delay: '-4s', opacity: 0.28 },
  { id: 10, left: '88%', size: 6, duration: '14s', delay: '-9s', opacity: 0.42 },
  { id: 11, left: '95%', size: 5, duration: '13s', delay: '-2.5s', opacity: 0.3 },
  { id: 12, left: '48%', size: 5, duration: '17s', delay: '-11s', opacity: 0.25 },
];

const BURST_PARTICLES = [
  { id: 1, tx: '-72px', ty: '-115px', size: 10, color: '#fde68a', delay: '0s' },
  { id: 2, tx: '-40px', ty: '-148px', size: 8, color: '#ffffff', delay: '0.04s' },
  { id: 3, tx: '0px', ty: '-162px', size: 12, color: '#fcd34d', delay: '0.02s' },
  { id: 4, tx: '42px', ty: '-146px', size: 8, color: '#ffffff', delay: '0.05s' },
  { id: 5, tx: '76px', ty: '-112px', size: 10, color: '#fde68a', delay: '0.01s' },
  { id: 6, tx: '-88px', ty: '-68px', size: 7, color: '#fecaca', delay: '0.06s' },
  { id: 7, tx: '88px', ty: '-64px', size: 7, color: '#fecaca', delay: '0.07s' },
  { id: 8, tx: '-18px', ty: '-125px', size: 6, color: '#fbbf24', delay: '0.08s' },
  { id: 9, tx: '22px', ty: '-120px', size: 6, color: '#fbbf24', delay: '0.06s' },
];

const LIGHT_COLORS = ['#fde047', '#4ade80', '#7dd3fc', '#fff7ed', '#fb923c'];

const makeLights = (prefix, count, colorOffset = 0, delayStep = 0.45, delayOffset = 0) =>
  Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-${i}`,
    color: LIGHT_COLORS[(i + colorOffset) % LIGHT_COLORS.length],
    delay: `${(i % 3) * delayStep + delayOffset}s`,
  }));

const LightBulb = ({ color, delay, orientation }) => (
  <span
    className={`${styles.lightBulbWrap} ${styles[`bulb_${orientation}`]}`}
    style={{ '--bulb-color': color, '--bulb-delay': delay }}
  >
    <span className={styles.lightSocket} />
    <span className={styles.lightBulb} />
  </span>
);

const ChristmasLightsFrame = ({
  children,
  topCount = 9,
  bottomCount = 9,
  sideCount = 2,
  className = '',
}) => {
  const topLights = makeLights('top', topCount, 0, 0.45, 0);
  const bottomLights = makeLights('bottom', bottomCount, 2, 0.45, 0.25);
  const leftLights = makeLights('left', sideCount, 1, 0.55, 0.2);
  const rightLights = makeLights('right', sideCount, 3, 0.55, 0.35);

  return (
    <div className={`${styles.lightsFrame} ${className}`}>
      <div className={styles.lightsWire} aria-hidden="true" />
      <div className={styles.lightsTop} aria-hidden="true">
        {topLights.map((light) => (
          <LightBulb
            key={light.id}
            color={light.color}
            delay={light.delay}
            orientation="top"
          />
        ))}
      </div>
      <div className={styles.lightsBottom} aria-hidden="true">
        {bottomLights.map((light) => (
          <LightBulb
            key={light.id}
            color={light.color}
            delay={light.delay}
            orientation="bottom"
          />
        ))}
      </div>
      <div className={styles.lightsLeft} aria-hidden="true">
        {leftLights.map((light) => (
          <LightBulb
            key={light.id}
            color={light.color}
            delay={light.delay}
            orientation="left"
          />
        ))}
      </div>
      <div className={styles.lightsRight} aria-hidden="true">
        {rightLights.map((light) => (
          <LightBulb
            key={light.id}
            color={light.color}
            delay={light.delay}
            orientation="right"
          />
        ))}
      </div>
      {children}
    </div>
  );
};

const GiftBow = ({ bow }) => (
  <svg
    className={styles.giftBow}
    viewBox="0 0 120 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Left tail */}
    <path
      d="M57 38 C46 43, 35 48, 25 53 L34 45 L24 41 C35 39, 46 37, 56 35 Z"
      fill={bow.tail}
      stroke={bow.stroke}
      strokeWidth="1.5"
    />
    {/* Right tail */}
    <path
      d="M63 38 C74 43, 85 48, 95 53 L86 45 L96 41 C85 39, 74 37, 64 35 Z"
      fill={bow.tail}
      stroke={bow.stroke}
      strokeWidth="1.5"
    />
    {/* Left loop */}
    <path
      d="M58 34 C44 10, 12 6, 14 26 C15 39, 39 40, 58 36 Z"
      fill={bow.loop}
      stroke={bow.stroke}
      strokeWidth="2"
    />
    <path
      d="M52 33 C40 19, 23 16, 23 26 C23 33, 38 35, 52 33 Z"
      fill={bow.shade}
      opacity="0.55"
    />
    {/* Right loop */}
    <path
      d="M62 34 C76 10, 108 6, 106 26 C105 39, 81 40, 62 36 Z"
      fill={bow.loop}
      stroke={bow.stroke}
      strokeWidth="2"
    />
    <path
      d="M68 33 C80 19, 97 16, 97 26 C97 33, 82 35, 68 33 Z"
      fill={bow.shade}
      opacity="0.55"
    />
    {/* Center knot */}
    <rect
      x="50"
      y="25"
      width="20"
      height="16"
      rx="5"
      fill={bow.knot}
      stroke={bow.stroke}
      strokeWidth="2"
    />
  </svg>
);

export default function MerryChristmas() {
  const [selectedGiftId, setSelectedGiftId] = useState(null);
  const [phase, setPhase] = useState('choose'); // 'choose' | 'opening' | 'fading' | 'revealed'
  const [qrMissing, setQrMissing] = useState(false);
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  const handleGiftClick = (giftId) => {
    if (selectedGiftId !== null || phase !== 'choose') return;

    setSelectedGiftId(giftId);
    setPhase('opening');

    // Start crossfading into the next page after the opening animation plays
    const fadeTimer = setTimeout(() => {
      setPhase('fading');
    }, 1250);

    // Finish transition and mount only the revealed page content
    const revealTimer = setTimeout(() => {
      setPhase('revealed');
    }, 1800);

    timersRef.current.push(fadeTimer, revealTimer);
  };

  const isRevealedView = phase === 'fading' || phase === 'revealed';

  return (
    <>
      <title>Merry Christmas</title>
      <div className={styles.page}>
        {/* Subtle CSS snowflakes (no external assets) */}
        <div className={styles.snowLayer} aria-hidden="true">
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              className={styles.snowflake}
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                opacity: flake.opacity,
              }}
            />
          ))}
        </div>

        {/* Step 1: Choose a gift */}
        {phase !== 'revealed' && (
          <section
            className={`${styles.chooseStage} ${phase === 'fading' ? styles.stageFadeOut : ''}`}
            aria-label="Choose a Christmas gift"
          >
            <header
              className={`${styles.header} ${selectedGiftId !== null ? styles.headerFade : ''}`}
            >
              <ChristmasLightsFrame topCount={9} bottomCount={9} sideCount={2}>
                <h1 className={styles.title}>Merry Christmas!</h1>
              </ChristmasLightsFrame>
              <p className={styles.subtitle}>Choose one gift</p>
            </header>

            <div className={styles.giftsRow}>
              {GIFTS.map((gift) => {
                const isSelected = selectedGiftId === gift.id;
                const isOtherSelected = selectedGiftId !== null && !isSelected;

                return (
                  <button
                    key={gift.id}
                    type="button"
                    className={[
                      styles.giftButton,
                      styles[`gift_${gift.variant}`],
                      isSelected ? styles.giftOpening : '',
                      isOtherSelected ? styles.giftDismissed : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => handleGiftClick(gift.id)}
                    disabled={selectedGiftId !== null}
                    aria-label={`Open ${gift.label}`}
                  >
                    <span className={styles.giftGlow} aria-hidden="true" />

                    <span className={styles.giftBurst} aria-hidden="true">
                      {BURST_PARTICLES.map((particle) => (
                        <span
                          key={particle.id}
                          className={styles.particle}
                          style={{
                            '--tx': particle.tx,
                            '--ty': particle.ty,
                            '--delay': particle.delay,
                            width: `${particle.size}px`,
                            height: `${particle.size}px`,
                            backgroundColor: particle.color,
                          }}
                        />
                      ))}
                    </span>

                    <span className={styles.giftBox} aria-hidden="true">
                      <span className={styles.giftLid}>
                        <GiftBow bow={gift.bow} />
                        <span className={styles.lidRibbonVertical} />
                      </span>

                      <span className={styles.giftBody}>
                        <span className={styles.bodyInnerGlow} />
                        <span className={styles.bodyRibbonVertical} />
                        <span className={styles.bodyRibbonHorizontal} />
                      </span>

                      <span className={styles.giftShadow} />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Step 2: Next page (still on the red background) */}
        {isRevealedView && (
          <main
            className={`${styles.revealedStage} ${phase === 'fading' ? styles.stageFadeIn : styles.stageVisible}`}
            aria-label="Christmas gift reveal"
          >
            <div className={styles.revealContent}>
              <h1 className={styles.revealTitle}>Namamasko po :3</h1>

              <ChristmasLightsFrame
                topCount={6}
                bottomCount={6}
                sideCount={7}
                className={styles.lightsFrameSquare}
              >
                <div className={styles.qrCard}>
                  {qrMissing ? (
                    <span className={styles.qrFallback}>Ay, hindi nag-load yung QR Code? Pa-message nalang po ako sa social ko HAHAHA</span>
                  ) : (
                    <img
                      src={carolingQrCode}
                      alt="Caroling QR code"
                      className={styles.qrImage}
                      draggable="false"
                      onError={() => setQrMissing(true)}
                    />
                  )}
                </div>
              </ChristmasLightsFrame>

              {carolingAudio && (
                <audio
                  className={styles.audioPlayer}
                  src={carolingAudio}
                  controls
                  autoPlay
                  loop
                  preload="metadata"
                >
                  Your browser does not support the audio element.
                </audio>
              )}
            </div>
          </main>
        )}

        <div className={styles.footerWrapper}>
          <Footer />
        </div>
      </div>
    </>
  );
}
