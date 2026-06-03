/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scale, Phone, User, CalendarDays, ShieldCheck, X, FileText, Menu, ChevronRight } from 'lucide-react';

// Import Child Components
import Hero from './components/Hero';
import Intro from './components/Intro';
import Services from './components/Services';
import AppointmentForm from './components/AppointmentForm';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';

export default function App() {
  // Navigation & View Control State
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Legal Modal Control
  const [docModal, setDocModal] = useState<{ isOpen: boolean; title: string; content: string }>({
    isOpen: false,
    title: "",
    content: ""
  });

  // Action log aggregator for system tracking
  const [logs, setLogs] = useState<string[]>([]);
  const addLog = (log: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${log}`]);
  };

  const navToSection = (sectId: string) => {
    setIsAdminMode(false);
    setMobileMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(sectId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleServiceSelect = (serviceName: string) => {
    setSelectedService(serviceName);
    navToSection("book-consultation");
  };

  const openDocument = (title: string, type: "privacy" | "terms") => {
    const privacyContent = `
अधिवक्ता रघुवीर सिंह कार्यालय ('हम', 'हमारा' या 'कार्यालय') में, हम आपकी गोपनीयता का अत्यंत सम्मान और सुरक्षा करते हैं। यह दस्तावेज जानकारी देता है कि जब आप हमारी कानूनी परामर्श वेबसाइट (https://ai.studio/build) का उपयोग करते हैं, तो आपकी विधिक जानकारी कैसे सुरक्षित रखी जाती है:

1. सूचना का संग्रह: हम ऑनलाइन अपॉइंटमेंट सिस्टम के माध्यम से आपका पूरा नाम, मोबाइल नंबर, ईमेल एड्रेस, स्थान (शहर) और आपके कानूनी मामले का विवरण एकत्र करते हैं।

2. गोपनीयता की सुरक्षा: अधिवक्ता अधिनियम, 1961 की धारा 126 के तहत, आपके और अधिवक्ता के बीच की सभी चर्चाएं और दस्तावेज विशेषाधिकार प्राप्त, सुरक्षित और 100% गोपनीय हैं। आपकी संवेदी कानूनी समस्याओं को किसी तीसरे पक्ष से साझा नहीं किया जाएगा।

3. सुरक्षा उपाय: हम आपके डेटा को अनधिकृत पहुंच या संदूषण से बचाने के लिए Google Cloud Security द्वारा संचालित फ़ायरवॉल और सुरक्षित फ़ायरबेस सुरक्षा नियमों का उपयोग करते हैं।

4. कुकीज़ नीति: हम आपकी सुविधा और पसंदीदा भाषा को याद रखने के लिए केवल आवश्यक स्थानीय ब्राउज़र कुकीज़ का उपयोग करते हैं।
    `;

    const termsContent = `
अधिवक्ता रघुवीर सिंह ऑनलाइन कानूनी परामर्श पोर्टल पर आपका स्वागत है। हमारी विधिक सेवाओं का लाभ उठाने के लिए निम्नलिखित नियम व शर्तों का पालन अनिवार्य है:

1. परामर्श बुकिंग और शुल्क: अपॉइंटमेंट स्लाट आरक्षित करने के लिए ₹500 का अग्रिम विधिक परामर्श शुल्क देय है। यह शुल्क रेज़रपे सुरक्षित माध्यम द्वारा लिया जाता है।

2. परामर्श की अवधि: ₹500 शुल्क के अंतर्गत प्राथमिक परामर्श सत्र की समयावधि अधिकतम 30 मिनट होगी। इस सत्र में मामला समझने और प्रारंभिक विधिक राय देने का कार्य किया जाएगा।

3. रिफंड एवं रद्दीकरण: यदि आप निर्धारित समय पर उपस्थित नहीं होते हैं, तो बुकिंग राशि वापस नहीं की जाएगी। तथापि, आप अपॉइंटमेंट से कम से कम 4 घंटे पूर्व कॉल करके स्लाट में परिवर्तन (Reschedule) निःशुल्क करा सकते हैं।

4. कोई वकील-क्लाइंट संबंध नहीं: केवल अग्रिम परामर्श शुल्क का भुगतान करने मात्र से अधिवक्ता-क्लाइंट का अंतिम प्रतिनिधित्व संबंध स्थापित नहीं होता है। अंतिम वकालतनामा जिला न्यायालय या अतिरिक्त जिला न्यायाधीश न्यायालय नोहर (ADJ COURT NOHAR) के नियमों और विधिक समझौतों के उपरांत ही निष्पादित किया जाएगा।
    `;

    setDocModal({
      isOpen: true,
      title,
      content: type === "privacy" ? privacyContent : termsContent
    });
  };

  return (
    <div className="min-h-screen bg-legal-dark text-gray-200 selection:bg-gold-500 selection:text-legal-dark">
      
      {/* Sticky Premium Navbar Header */}
      <header className="sticky top-0 z-40 bg-legal-dark/85 backdrop-blur-md border-b border-gold-950/50">
        <div className="container mx-auto px-4 max-w-6xl h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <button
            type="button"
            onClick={() => navToSection("hero")}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-md bg-gold-950/80 border border-gold-500/35 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-legal-dark transition duration-300">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-lg md:text-xl font-bold text-white block group-hover:text-gold-300 transition duration-300">अधिवक्ता रघुवीर सिंह</span>
              <span className="text-[10px] text-gold-500 uppercase tracking-widest font-semibold block leading-none">B.A., LL.B., DLL</span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-gray-300 font-sans">
            <button type="button" onClick={() => navToSection("hero")} className="hover:text-gold-400 transition cursor-pointer">होम</button>
            <button type="button" onClick={() => navToSection("about")} className="hover:text-gold-400 transition cursor-pointer">बायो</button>
            <button type="button" onClick={() => navToSection("services")} className="hover:text-gold-400 transition cursor-pointer">विधिक सेवाएं</button>
            <button type="button" onClick={() => navToSection("reviews")} className="hover:text-gold-400 transition cursor-pointer">समीक्षाएं</button>
            <button type="button" onClick={() => navToSection("faq")} className="hover:text-gold-400 transition cursor-pointer">FAQs</button>
            <button type="button" onClick={() => navToSection("contact")} className="hover:text-gold-400 transition cursor-pointer">संपर्क</button>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="header-admin-toggle-btn"
              type="button"
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`px-4 py-2 border text-xs font-bold rounded uppercase tracking-wider transition cursor-pointer ${
                isAdminMode 
                  ? "bg-gold-500 border-gold-300 text-legal-dark font-black" 
                  : "bg-transparent border-gold-950 text-gold-400 hover:bg-gold-500 hover:text-legal-dark hover:border-gold-300"
              }`}
            >
              {isAdminMode ? "क्लाइंट व्यू" : "प्रबंधक पैनल (Admin)"}
            </button>
            {!isAdminMode && (
              <button
                id="header-book-cta-btn"
                type="button"
                onClick={() => navToSection("book-consultation")}
                className="px-4.5 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-legal-dark text-xs font-extrabold rounded shadow-md tracking-wider uppercase cursor-pointer"
              >
                बुक अपॉइन्टमेंट
              </button>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-admin-panel-btn"
              type="button"
              onClick={() => setIsAdminMode(!isAdminMode)}
              className="mr-1 py-1.5 px-3 border border-gold-950 text-[10px] text-gold-400 rounded font-bold uppercase transition"
            >
              {isAdminMode ? "क्लाइंट व्यू" : "Admin"}
            </button>
            <button
              id="mobile-menu-hamburger-btn"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 border border-gold-950 rounded flex items-center justify-center text-gold-400 hover:bg-legal-gray"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Mobile menu sheet */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-legal-gray border-b border-gold-950/60 overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4 space-y-3.5 flex flex-col text-sm font-semibold">
                <button type="button" onClick={() => navToSection("hero")} className="text-left py-1 hover:text-gold-300 text-white cursor-pointer">होम</button>
                <button type="button" onClick={() => navToSection("about")} className="text-left py-1 hover:text-gold-300 text-white cursor-pointer">बायो</button>
                <button type="button" onClick={() => navToSection("services")} className="text-left py-1 hover:text-gold-300 text-white cursor-pointer">विधिक सेवाएं</button>
                <button type="button" onClick={() => navToSection("reviews")} className="text-left py-1 hover:text-gold-300 text-white cursor-pointer">समीक्षाएं</button>
                <button type="button" onClick={() => navToSection("faq")} className="text-left py-1 hover:text-gold-300 text-white cursor-pointer">FAQs</button>
                <button type="button" onClick={() => navToSection("contact")} className="text-left py-1 hover:text-gold-300 text-white cursor-pointer">संपर्क</button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navToSection("book-consultation");
                  }}
                  className="w-full text-center py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 text-legal-dark rounded font-bold text-xs uppercase"
                >
                  बुक अपॉइन्टमेंट
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main View Coordinators */}
      <main>
        <AnimatePresence mode="wait">
          {isAdminMode ? (
            <motion.div
              key="admin-scene"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              {/* Load CRM Board */}
              <AdminPanel onAddLog={addLog} />
            </motion.div>
          ) : (
            <motion.div
              key="client-scene"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Home components */}
              <Hero onBookClick={() => navToSection("book-consultation")} />
              
              <Intro />
              
              <Services onServiceSelect={handleServiceSelect} />
              
              <AppointmentForm
                initialServiceSelected={selectedService}
                onClearInitialService={() => setSelectedService("")}
              />
              
              <Reviews />
              
              <FAQ />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Footer Section */}
      <Footer onNavClick={navToSection} openDocModal={openDocument} />

      {/* Trust & Legal Documents Modal Overlay */}
      <AnimatePresence>
        {docModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative max-w-2xl w-full bg-legal-gray border-2 border-gold-500/40 rounded-md p-6 md:p-8 shadow-2xl overflow-hidden"
            >
              {/* Close Button top corner */}
              <button
                type="button"
                id="doc-modal-close-btn"
                onClick={() => setDocModal(prev => ({ ...prev, isOpen: false }))}
                className="absolute top-4 right-4 w-8 h-8 rounded border border-gold-950/70 hover:border-gold-500 flex items-center justify-center text-gray-500 hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gold-400">
                  <FileText className="w-6 h-6" />
                  <h3 className="font-serif text-lg md:text-xl font-bold text-white">{docModal.title}</h3>
                </div>
                <div className="w-16 h-0.5 bg-gold-500 rounded-full" />

                {/* Body paragraph content */}
                <div className="text-gray-300 text-xs md:text-sm leading-relaxed whitespace-pre-wrap font-sans max-h-[380px] overflow-y-auto pr-2">
                  {docModal.content}
                </div>

                <div className="pt-4 border-t border-gold-950/40 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setDocModal(prev => ({ ...prev, isOpen: false }))}
                    className="px-5 py-2 bg-gradient-to-r from-gold-600 to-gold-500 text-legal-dark font-bold text-xs uppercase rounded cursor-pointer hover:from-gold-500"
                  >
                    सहमति है (I Agree)
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
