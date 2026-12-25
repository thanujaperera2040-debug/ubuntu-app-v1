import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PRESS_SPEED_MODES } from './data/packagingData';
import GravurePressBackground from './components/GravurePressBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductionPressConsole from './components/ProductionPressConsole';
import ColorFinishPreviewer from './components/ColorFinishPreviewer';
import CapabilitiesSection from './components/CapabilitiesSection';
import QuickQuoteCTA from './components/QuickQuoteCTA';
import QuoteModal from './components/QuoteModal';
import Footer from './components/Footer';

const ALL_UNITS_ON = {
  cyan: true,
  magenta: true,
  yellow: true,
  black: true,
  orange: true,
  green: true,
  violet: true,
  gold: true,
};

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quotePreset, setQuotePreset] = useState(null);
  const [speedMode, setSpeedMode] = useState('prod');
  const [channels, setChannels] = useState(ALL_UNITS_ON);

  const currentSpeed = PRESS_SPEED_MODES.find((m) => m.id === speedMode) || PRESS_SPEED_MODES[2];
  const isPaused = speedMode === 'pause';

  const toggleChannel = (id) => {
    setChannels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const applyPreset = (preset) => {
    if (preset === 'all') {
      setChannels(ALL_UNITS_ON);
    } else if (preset === 'cmyk') {
      setChannels({
        cyan: true,
        magenta: true,
        yellow: true,
        black: true,
        orange: false,
        green: false,
        violet: false,
        gold: false,
      });
    } else if (preset === 'spots') {
      setChannels({
        cyan: false,
        magenta: false,
        yellow: false,
        black: true,
        orange: true,
        green: true,
        violet: true,
        gold: true,
      });
    }
  };

  const openDefaultQuote = () => {
    setQuotePreset(null);
    setQuoteOpen(true);
  };

  const openQuoteWithFinish = (finish, colorCount, shape) => {
    setQuotePreset({ finish, colorCount, shape });
    setQuoteOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{ '--press-scale': currentSpeed.scale }}
        className={`relative min-h-screen overflow-x-clip ${isPaused ? 'press-paused' : ''}`}
      >
        {/* Real Factory Floor Photo + Animated 8-Color Rotogravure Press Overlay */}
        <GravurePressBackground engagedUnits={channels} />

        {/* Top Bar with Live Machine Telemetry */}
        <Navbar onOpenQuote={openDefaultQuote} currentSpeed={currentSpeed} />

        <main className="relative z-20">
          <HeroSection
            onOpenQuote={openDefaultQuote}
            pressConsole={
              <ProductionPressConsole
                speedMode={speedMode}
                onChangeSpeedMode={setSpeedMode}
                engagedUnits={channels}
                onToggleUnit={toggleChannel}
                onResetAllUnits={() => applyPreset('all')}
              />
            }
          />
          <ColorFinishPreviewer
            channels={channels}
            onToggleChannel={toggleChannel}
            onApplyPreset={applyPreset}
            onOpenQuoteWithFinish={openQuoteWithFinish}
          />
          <CapabilitiesSection />
          <QuickQuoteCTA onOpenQuote={openDefaultQuote} />
        </main>

        <Footer onOpenQuote={openDefaultQuote} />

        <QuoteModal
          isOpen={quoteOpen}
          onClose={() => setQuoteOpen(false)}
          initialPreset={quotePreset}
        />
      </div>
    </MotionConfig>
  );
}
