/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Advocate } from '../types';
import { Award, Briefcase, GraduationCap, CheckCircle2, BookOpen, Users, Phone, Mail, Scale } from 'lucide-react';

const DEFAULT_ASSOCIATES: Advocate[] = [
  {
    id: "adv_seed_1",
    fullName: "अधिवक्ता शशि कुमार सहारण",
    qualification: "B.A. ,L.L.B.",
    experience: 15,
    specialization: "सिविल मामले, पारिवारिक विवाद एवं विधिक परामर्श (Civil, Family & Consulting)",
    mobile: "9667254783",
    email: "shashi.saharan@gmail.com"
  },
  {
    id: "adv_seed_2",
    fullName: "अधिवक्ता बजरंग लाल शर्मा",
    qualification: "B.A. , LLB.",
    experience: 18,
    specialization: "Criminal Cases, Landlord-Property-Disputes, Land Revenue",
    mobile: "9461746753",
    email: "bajrang.sharma@gmail.com"
  }
];

export default function Intro() {
  const [partnerAdvocates, setPartnerAdvocates] = useState<Advocate[]>(DEFAULT_ASSOCIATES);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "advocates"), (snapshot) => {
      const fetched: Advocate[] = [];
      snapshot.forEach((doc) => {
        fetched.push({ id: doc.id, ...doc.data() } as Advocate);
      });

      // Filter out legacy seed documents and specific legacy names that should be replaced
      const filtered = fetched
        .filter(adv => adv.id !== "adv_seed_3" && adv.id !== "adv_seed_4")
        .filter(adv => adv.fullName !== "अधिवक्ता बलदेव राज सारस्वत" && adv.fullName !== "अधिवक्ता रामस्वरूप सुथार");

      if (filtered.length > 0) {
        setPartnerAdvocates(filtered);
      } else {
        setPartnerAdvocates(DEFAULT_ASSOCIATES);
      }
    }, () => {
      setPartnerAdvocates(DEFAULT_ASSOCIATES);
    });

    return () => unsubscribe();
  }, []);
  return (
    <section id="about" className="py-24 bg-legal-gray relative overflow-hidden">
      {/* Decorative light elements */}
      <div className="absolute top-1/2 -right-64 w-[400px] h-[400px] bg-gold-950/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-gold-900/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <span className="font-serif text-gold-400 text-sm md:text-md uppercase tracking-widest font-semibold">अधिवक्ता परिचय</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-bold tracking-tight mt-2">
            अधिवक्ता रघुवीर सिंह से मिलें
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image with frame */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group max-w-[360px] md:max-w-[400px]"
            >
              {/* Outer Golden Border frame */}
              <div className="absolute -inset-2.5 rounded-lg bg-gradient-to-tr from-gold-700 via-gold-500 to-gold-900 opacity-70 group-hover:opacity-100 transition duration-300 blur-sm -z-10" />
              <div className="absolute -inset-1 rounded-lg border-2 border-gold-400/40 -z-10" />

              {/* Real profile image replaced with a pristine golden logo blank placeholder */}
              <div className="bg-legal-dark overflow-hidden rounded-md border border-gold-950 shadow-2xl h-[420px] w-[340px] md:w-[380px] relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-legal-dark via-legal-gray/70 to-legal-dark/95 flex flex-col items-center justify-center p-8 text-center">
                  <Scale className="w-20 h-20 text-gold-500/80 mb-6 drop-shadow-[0_0_15px_rgba(212,175,55,0.25)] flex-shrink-0" />
                  <div className="w-12 h-[2px] bg-gold-500/30 mb-2" />
                  <span className="text-gold-400/40 text-[10px] tracking-widest font-mono uppercase font-black">ADJ COURT NOHAR</span>
                </div>
              </div>

              {/* Float Experience Card */}
              <div className="absolute bottom-6 -right-6 md:-right-8 bg-gradient-to-br from-gold-500 to-gold-700 text-legal-dark p-4 rounded-md shadow-xl border border-gold-300">
                <div className="flex items-center gap-2">
                  <Award className="w-8 h-8 text-legal-dark" />
                  <div>
                    <p className="text-2xl font-black font-serif leading-none">28+</p>
                    <p className="text-xs font-semibold uppercase tracking-wider mt-0.5 leading-none">वर्षों का अनुभव</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Information description */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-6"
            >
              <h3 className="text-2xl md:text-3xl font-serif text-white font-bold leading-tight">
                वरिष्ठ अधिवक्ता एवं कानूनी सलाहकार
              </h3>

              <p className="text-gray-300 text-base md:text-lg leading-relaxed font-sans">
                अधिवक्ता रघुवीर सिंह पिछले 28 वर्षों से भारतीय न्यायिक प्रणाली में ईमानदारी, पारदर्शिता और कर्तव्यनिष्ठा के साथ सक्रिय हैं। वर्तमान समय में वे क्षेत्र के सबसे अनुभवी व प्रतिष्ठित विचारकों में से एक माने जाते हैं, जिनका मुख्य उद्देश्य पीड़ित जनों को उचित एवं त्वरित न्याय दिलाना है।
              </p>

              {/* Bio Details Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="bg-legal-dark/60 p-4 rounded-md border border-gold-500/10 flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-gold-400 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-gold-200 text-sm font-semibold uppercase tracking-wider">शैक्षणिक योग्यता</h4>
                    <p className="text-white font-medium text-base mt-1">B.A., LL.B., DLL</p>
                    <p className="text-gray-500 text-xs">(बैचलर ऑफ आर्ट्स, बैचलर ऑफ लॉ, डिप्लोमा इन लेबर लॉ)</p>
                  </div>
                </div>

                <div className="bg-legal-dark/60 p-4 rounded-md border border-gold-500/10 flex items-start gap-3">
                  <Briefcase className="w-5 h-5 text-gold-400 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-gold-200 text-sm font-semibold uppercase tracking-wider">कानूनी विशेषज्ञता</h4>
                    <p className="text-white font-medium text-base mt-1">सिविल, आपराधिक व भूमि विवाद</p>
                    <p className="text-gray-500 text-xs">28 वर्षों का निरंतर न्यायिक अभ्यास</p>
                  </div>
                </div>
              </div>

              {/* Achievements & Affirmations */}
              <div className="pt-4 border-t border-gold-950/40">
                <h4 className="font-serif text-white text-lg font-semibold mb-3 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-gold-400" />
                  प्रमुख उपलब्धियां एवं कार्यक्षेत्र
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-gray-400 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                    <span>बार एसोसिएशन अतिरिक्त जिला न्यायाधीश नोहर (ADJ COURT NOHAR) के सक्रिय सदस्य</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                    <span>जटिल भू-राजस्व व सीमांकन मामलों में विश्वसनीय रिकॉर्ड</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                    <span>सैकड़ों आपराधिक मुकदमों में सफलतापूर्वक अग्रिम जमानत</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                    <span>पारिवारिक समझौतों और वसीयत का सटीक ड्राफ्टिंग</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* New Associate Advocates Panel - dynamically rendered from Firestore */}
          {partnerAdvocates.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-20 pt-16 border-t border-gold-950/25"
            >
              <div className="text-center mb-10">
                <span className="font-serif text-gold-400 text-xs md:text-sm uppercase tracking-wider font-semibold">सहयोगी विधिक पैनल</span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mt-1">हमारे सम्बद्ध वरिष्ठ पैनल अधिवक्ता</h3>
                <p className="text-gray-400 text-xs mt-1.5 max-w-xl mx-auto">
                  विशिष्ट व विधिक प्रतिनिधित्व सुनिश्चित करने हेतु रघुवीर सिंह जी के साथ संबद्ध अन्य विशेषज्ञ वकील।
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {partnerAdvocates.map((adv) => (
                  <div key={adv.id} className="p-5 bg-legal-dark border border-gold-950/70 hover:border-gold-500/20 rounded-md transition duration-300 relative group flex gap-3.5 items-start">
                    <div className="w-10 h-10 rounded bg-gold-950/80 border border-gold-500/35 flex items-center justify-center text-gold-400 shrink-0 mt-0.5">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <div>
                        <h4 className="text-white text-base font-bold font-serif">{adv.fullName}</h4>
                        <span className="text-[10px] text-gold-400 uppercase tracking-widest font-bold font-sans block">{adv.qualification} • {adv.experience} वर्ष अनुभव</span>
                      </div>
                      <p className="text-gray-400 text-xs leading-relaxed italic pr-2">
                        "{adv.specialization}"
                      </p>
                      
                      <div className="h-[1px] bg-gold-950/40 my-2" />

                      <div className="flex flex-col gap-1 text-[11px] text-gray-500 font-mono">
                        <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-gold-400/80" /> {adv.mobile}</span>
                        {adv.email && <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-gold-400/80" /> {adv.email}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </section>
  );
}
