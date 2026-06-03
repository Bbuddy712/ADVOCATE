/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Scale } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

const FAQ_LIST: FAQItem[] = [
  {
    q: "अधिवक्ता रघुवीर सिंह से मिलने का परामर्श शुल्क क्या है?",
    a: "कार्यालय में व्यक्तिगत मुलाकात या विस्तृत डिजिटल कानूनी परामर्श परामर्श का अग्रिम शुल्क ₹500 है। यह राशि नियुक्ति आरक्षित करते समय सुरक्षित रेज़रपे माध्यम द्वारा जमा की जाती है।"
  },
  {
    q: "क्या ₹500 शुल्क के बाद अन्य कोई अतिरिक्त हिडन शुल्क भी रहता है?",
    a: "नहीं, प्राथमिक कानूनी परामर्श सत्र (30 मिनट) के लिए आपसे कोई अन्य शुल्क नहीं लिया जाएगा। यदि भविष्य में आप किसी मुकदमे की पैरवी या कोर्ट ड्राफ्टिंग का अनुबंध करते हैं, तो केस फाइलों के अनुसार फीस अलग से वकील साहब द्वारा तय की जाएगी।"
  },
  {
    q: "अपॉइंटमेंट बुक करने के बाद क्या मैं अपनी तारीख या समय बदल सकता हूँ?",
    a: "हाँ, यदि आप किसी अपरिहार्य कारण से निर्धारित समय पर उपस्थित नहीं हो पाते हैं, तो आप हमारे सहायता ईमेल अथवा संपर्क नंबर पर कॉल करके बुकिंग समय में संशोधन (Reschedule) करा सकते हैं।"
  },
  {
    q: "क्या मेरी समस्या व बातचीत का विवरण पूर्ण रूप से गोपनीय रहेगा?",
    a: "हाँ, अधिवक्ता अधिनियम, 1961 के तहत एक एडवोकेट और क्लाइंट के बीच हुई बातचीत कानूनी तौर पर 100% विशेषाधिकार युक्त और गोपनीय है। आपकी अनुमति के बिना आपके मामले की कोई भी जानकारी तीसरे पक्ष से साझा नहीं की जाएगी।"
  },
  {
    q: "यदि भुगतान हो जाए और स्लॉट पुष्टिकरण न मिले, तो क्या करें?",
    a: "ऐसी अत्यंत दुर्लभ स्थिति में चिंता न करें। हमारा बुकिंग सर्वर रीयल-टाइम में काम करता है। यदि राशि बैंक से कट जाती है, तो आपको स्वचालित रसीद मिल जाएगी। यदि कोई तकनिकी समस्या आती है, तो आप लेन-देन आईडी के साथ हमारे कार्यालयीन व्हाट्सएप नंबर पर संपर्क कर सकते हैं, 10 मिनट में आपका स्लॉट सक्रिय कर दिया जाएगा।"
  },
  {
    q: "क्या अधिवक्ता रघुवीर सिंह अन्य संबंधित न्यायालयों में भी मुकदमों की पैरवी करते हैं?",
    a: "हाँ, सिविल व राजस्व मामलों के वरिष्ठ परामर्शदाता होने के नाते रघुवीर सिंह जी अतिरिक्त जिला न्यायाधीश नोहर (ADJ COURT NOHAR) के अतिरिक्त अन्य जिला न्यायालयों व राजस्व मंडलों में भी नियमित रूप से मुकदमों की पैरवी करते हैं।"
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-legal-dark relative overflow-hidden">
      {/* Dynamic background lighting */}
      <div className="absolute bottom-10 right-0 w-[400px] h-[300px] bg-gold-950/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <span className="font-serif text-gold-400 text-sm md:text-md uppercase tracking-widest font-semibold">जिज्ञासा समाधान</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-bold tracking-tight mt-2">
            अक्सर पूछे जाने वाले प्रश्न (FAQ)
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="space-y-4">
          {FAQ_LIST.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="bg-legal-gray border border-gold-950/50 rounded-md overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  id={`faq-toggle-btn-${idx}`}
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 text-white hover:text-gold-300 transition-colors cursor-pointer"
                >
                  <span className="font-serif font-bold text-sm md:text-base leading-snug flex items-center gap-2">
                    <Scale className="w-4 h-4 text-gold-400 shrink-0" />
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-gold-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gold-400 shrink-0" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5 pt-1 text-gray-400 text-xs md:text-sm leading-relaxed border-t border-legal-dark/30 font-sans">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
