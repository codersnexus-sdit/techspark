"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Calendar, Clock } from 'lucide-react';
import Shuffle from '@/components/ui/Shuffle';
import GradientBlinds from '@/components/ui/GradientBlinds';
import { Press_Start_2P } from 'next/font/google';

const pressStart = Press_Start_2P({ weight: '400', subsets: ['latin'] });

export default function HeroSection() {
  return (
    <section className="relative flex min-h-dvh flex-col overflow-x-hidden bg-black text-white">
      {/* GradientBlinds Background - full page */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <GradientBlinds
          gradientColors={['#FF9FFC', '#5227FF']}
          angle={45}
          blindCount={12}
          blindMinWidth={50}
          spotlightRadius={0.5}
          spotlightSoftness={1}
          spotlightOpacity={0.9}
          shine={0.4}
          relief={0.5}
          glow={0.4}
          sway={0.35}
          hoverTilt={0.6}
          clickEffect="ripple"
          noise={0.3}
          mouseDampening={0.15}
          distortAmount={0.1}
          shineDirection="left"
          mixBlendMode=""
        />
      </div>

      {/* Optional overlays for readability (don't block pointer events) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-black/20 via-black/40 to-black/60" />

      {/* Content sits below the fixed navbar. Spacing and type scale with the viewport. */}
      <div className="relative z-20 flex w-full min-w-0 flex-1 flex-col items-center px-4 pt-20 pb-[clamp(1.25rem,6svh,4rem)] text-center [justify-content:safe_center] sm:px-6 lg:px-8 lg:pt-24 xl:pt-28">
        <div className="mx-auto w-full max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-full max-w-full">
              <Shuffle
                text="TechSpark"
                className={`mx-auto max-w-full font-bold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] ${pressStart.className}`}
                style={{
                  color: '#ffffff',
                  WebkitTextFillColor: '#ffffff',
                  // Nine Press Start 2P glyphs are ~1em each. Cap by width, height, and 6rem.
                  fontSize: 'min(6rem, 12svh, calc((100vw - 3rem) / 9.15))',
                  lineHeight: 1.35,
                }}
                shuffleDirection="right"
                duration={0.22}
                animationMode="evenodd"
                shuffleTimes={1}
                ease="power3.out"
                stagger={0.02}
                threshold={0.1}
                triggerOnce={true}
                triggerOnHover={true}
                respectReducedMotion={true}
                tag="h1"
              />
            </div>

            <motion.div
              className="mt-[clamp(0.75rem,2.6svh,2.5rem)] flex w-full max-w-3xl flex-col items-center gap-[clamp(0.35rem,1.2svh,1rem)] px-1"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              {/* Line 1: Location */}
              <div className="flex max-w-full items-center justify-center gap-2 text-sm text-white/90 sm:gap-3 sm:text-base md:text-lg lg:text-xl">
                <MapPin className="h-4 w-4 shrink-0 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                <span className="font-mono text-balance">Seminar Hall - PG Building</span>
              </div>
              {/* Line 2: Date | Time. Wraps on very narrow screens. */}
              <div className="flex max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-white/90 sm:text-base md:gap-x-8 md:text-lg lg:text-xl">
                <div className="flex items-center gap-2 sm:gap-3">
                  <Calendar className="h-4 w-4 shrink-0 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                  <span className="font-mono">29th September 2025</span>
                </div>
                <span className="hidden h-5 w-px bg-white/30 min-[340px]:inline-block" />
                <div className="flex items-center gap-2 sm:gap-3">
                  <Clock className="h-4 w-4 shrink-0 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                  <span className="font-mono">9:00am</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="mt-[clamp(0.75rem,2.6svh,2.5rem)] flex w-full flex-col items-center justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
            >
              <motion.div
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                animate={{
                  boxShadow: [
                    '0 0 0 rgba(153,41,234,0.0)',
                    '0 0 28px rgba(153,41,234,0.45)',
                    '0 0 0 rgba(153,41,234,0.0)'
                  ]
                }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-xl"
              >
                <Link 
                  href="/register" 
                  className="relative flex max-w-full items-center overflow-hidden rounded-2xl px-6 py-3 text-base font-semibold text-white shadow-lg backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 group sm:px-10 sm:py-4 sm:text-lg"
                  aria-label="Register Now"
                >
                  {/* Animated border gradient */}
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 rounded-2xl p-[1.5px]"
                    style={{ backgroundImage: 'linear-gradient(135deg, rgba(124,58,237,0.6), rgba(147,51,234,0.6), rgba(124,58,237,0.6))', backgroundSize: '300% 300%' }}
                    animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  />
                  {/* Inner surface */}
                  <span className="absolute inset-[2px] rounded-[14px] bg-black/30" />
                  {/* Animated gradient fill */}
                  <motion.span
                    aria-hidden
                    className="absolute inset-[2px] rounded-[14px] -z-10"
                    style={{ backgroundImage: 'linear-gradient(90deg, #7c3aed, #9333ea, #7c3aed)', backgroundSize: '220% 220%' }}
                    animate={{ backgroundPosition: ['0% 50%', '100% 50%'] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                  />
                  {/* Shimmer sweep */}
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute -inset-y-6 -left-24 w-24 rotate-12 bg-white/25 blur-md"
                    animate={{ x: ['0%', '220%'], opacity: [0, 1, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  {/* Content */}
                  <span className="relative z-10 flex items-center">
                    Register Now
                    <motion.span
                      className="ml-2"
                      initial={{ x: 0 }}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.span>
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient for smooth transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[clamp(2.5rem,10svh,8rem)] bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}