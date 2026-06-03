/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldCheck, Award, Users, Scale, AlertCircle } from 'lucide-react';
import heroBanner from '../assets/images/advocate_hero_banner_1780139893192.png';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 pb-24">
      {/* Background Image with Dark & Golden Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBanner}
          alt="Advocate chamber background"
          className="w-full h-full object-cover object-center opacity-30 scale-105 filter blur-[1px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-legal-dark via-legal-dark/95 to-legal-dark/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-legal-dark via-transparent to-legal-dark/50" />
        {/* Subtle glowing gold orb */}
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold-600/10 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Premium Text & Call to Actions */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gold-950/85 to-gold-900/60 border border-gold-500/35 rounded-full text-gold-300 text-xs md:text-sm tracking-wide font-medium backdrop-blur-md shadow-md"
            >
              <Scale className="w-4 h-4 text-gold-400 shrink-0" />
              <span>अतिरिक्त जिला न्यायाधीश न्यायालय नोहर (ADJ COURT NOHAR)</span>
            </motion.div>

            {/* Main Premium Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-serif text-3xl md:text-5xl lg:text-5xl text-white font-bold leading-tight tracking-tight"
              >
                <span className="bg-gradient-to-r from-gold-200 via-gold-400 to-gold-100 bg-clip-text text-transparent drop-shadow-sm font-black block mb-2">
                  28 वर्षों के अनुभव के साथ
                </span>
                <span className="text-white block">
                  विश्वसनीय कानूनी परामर्श
                </span>
              </motion.h1>
            </div>

            {/* Subtitle description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed font-sans max-w-2xl"
            >
              सत्य, न्याय और गोपनीयता के प्रति पूर्णतः समर्पित। सिविल विवाद, आपराधिक केस, भूमि विवाद, पारिवारिक मामले, व वसीयत नामांकन में 28 वर्षों के सतत अनुभव द्वारा त्वरित व सटीक कानूनी पैरवी एवं समाधान।
            </motion.p>

            {/* Buttons Custom Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 max-w-lg"
            >
              <button
                id="hero-book-appointment-btn"
                onClick={onBookClick}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-legal-dark rounded-md font-bold text-base hover:from-gold-500 hover:to-gold-400 shadow-xl shadow-gold-500/10 hover:shadow-gold-500/20 active:scale-97 transition duration-200 cursor-pointer flex items-center justify-center gap-2 border border-gold-300"
              >
                अपॉइंटमेंट बुक करें
                <span className="text-lg">→</span>
              </button>
              <button
                id="hero-get-consultation-btn"
                onClick={onBookClick}
                className="w-full sm:w-auto px-8 py-4 bg-legal-gray/90 border border-gold-500/35 hover:border-gold-400/60 text-gold-300 rounded-md font-bold text-base hover:bg-legal-gray/40 active:scale-97 transition duration-200 text-center backdrop-blur cursor-pointer"
              >
                परामर्श प्राप्त करें
              </button>
            </motion.div>

            {/* Feature stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-gold-950/40"
            >
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 mb-1 text-gold-400">
                  <Award className="w-4 h-4 md:w-5 md:h-5 text-gold-300" />
                  <span className="font-serif text-xl md:text-3xl font-black text-white">28+ वर्ष</span>
                </div>
                <span className="text-gray-500 text-xs font-sans">निरंतर अभ्यास</span>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 mb-1 text-gold-400">
                  <Users className="w-4 h-4 md:w-5 md:h-5 text-gold-300" />
                  <span className="font-serif text-xl md:text-3xl font-black text-white">5K+</span>
                </div>
                <span className="text-gray-500 text-xs font-sans">संतुष्ट मुवक्किल</span>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 mb-1 text-gold-400">
                  <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-gold-300" />
                  <span className="font-serif text-xl md:text-3xl font-black text-white">100%</span>
                </div>
                <span className="text-gray-500 text-xs font-sans">पूर्ण गोपनीयता</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Prominent Advocate Portrait Display */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative group w-full max-w-[340px] md:max-w-[380px]"
            >
              {/* Complex Premium Outer Frame */}
              <div className="absolute -inset-3.5 rounded-lg bg-gradient-to-tr from-gold-800 via-gold-500 to-gold-900 opacity-60 group-hover:opacity-90 transition duration-300 blur-sm -z-10" />
              <div className="absolute -inset-1 rounded-lg border border-gold-400/40 -z-10" />
              
              {/* Profile Image container */}
              <div className="bg-legal-dark overflow-hidden rounded-md border border-gold-950/90 shadow-2xl relative min-h-[380px] w-full flex items-center justify-center">
                {/* Elegant minimalist gold emblem instead of a face image */}
                <div className="absolute inset-0 bg-gradient-to-tr from-legal-dark via-legal-gray/70 to-legal-dark/95 flex flex-col items-center justify-center p-8 text-center">
                  <Scale className="w-20 h-20 text-gold-500/80 mb-6 drop-shadow-[0_0_15px_rgba(212,175,55,0.25)]" />
                  <div className="w-12 h-[2px] bg-gold-500/30 mb-2" />
                  <span className="text-gold-400/40 text-[10px] tracking-widest font-mono uppercase font-black">ADVOCATE OFFICE</span>
                </div>
                
                {/* Floating caption overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent border-t border-gold-950/30 text-center">
                  <h3 className="font-serif text-lg font-bold text-white tracking-wide">अधिवक्ता रघुवीर सिंह</h3>
                  <p className="text-[10px] text-gold-400 uppercase tracking-widest font-black font-sans mt-0.5">B.A., LL.B., DLL (28 वर्ष अनुभव)</p>
                </div>
              </div>

              {/* Float Badge Indicator */}
              <div className="absolute -top-3.5 -left-3.5 bg-gradient-to-tr from-gold-500 to-gold-700 text-legal-dark px-3.5 py-1.5 rounded shadow-xl border border-gold-300 font-serif font-black text-xs uppercase tracking-wider">
                वरिष्ठ अधिवक्ता
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
