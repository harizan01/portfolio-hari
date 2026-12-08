import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import StatusBoard from './components/StatusBoard';
import Pipeline from './components/Pipeline';
import Marquee from './components/Marquee';
import Stages from './components/Stages';
import Projects from './components/Projects';
import Toolbox from './components/Toolbox';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import StageIndicator from './components/StageIndicator';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-ink" style={{ scaleX }} />
      <a
        href="#main"
        className="sr-only z-[70] rounded-full bg-ink px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <StatusBoard />
        <Pipeline />
        <Marquee />
        <Stages />
        <Projects />
        <Toolbox />
        <Credentials />
        <Contact />
      </main>
      <StageIndicator />
    </MotionConfig>
  );
}
