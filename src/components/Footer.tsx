/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Scale, ChevronRight, Send, Shield, BookOpen, Clock } from 'lucide-react';

interface FooterProps {
  onNavClick: (sectId: string) => void;
  openDocModal: (title: string, type: "privacy" | "terms") => void;
}

export default function Footer({ onNavClick, openDocModal }: FooterProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [msg, setMsg] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) {
      alert("कृपया नाम और मोबाइल नंबर अवश्य भरें।");
      return;
    }
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setName("");
      setMobile("");
      setMsg("");
    }, 1500);
  };

  return (
    <footer id="contact" className="bg-legal-gray border-t border-gold-950/60 pt-20">
      <div className="container mx-auto px-4 max-w-6xl pb-12">
        {/* Contact info grid & Quick Queries */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Col 1: Contacts & address (Span 6) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-gold-400">
              <Scale className="w-8 h-8 text-gold-500" />
              <div className="font-serif">
                <span className="text-xl font-bold text-white block">अधिवक्ता रघुवीर सिंह</span>
                <span className="text-[10px] uppercase tracking-widest text-gold-500">28 वर्ष का कानूनी विश्वास</span>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed font-sans">
              हम आपके वैधानिक अधिकारों की पैरवी करने, मुकदमों को ईमानदारी से सुलझाने तथा सही विधिक परामर्श प्रदान करने हेतु प्रतिबद्ध हैं।
            </p>

            <div className="space-y-4 text-sm text-gray-300 font-sans">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">कार्यालय का पता:</p>
                  <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                    चैंबर नंबर 106, वकील चेम्बर्स परिसर, अतिरिक्त जिला न्यायाधीश नोहर, जिला हनुमानगढ़, राजस्थान - 335523
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <p className="text-gray-400 text-xs">कार्यालय फोन:</p>
                  <a href="tel:8949069404" className="text-white font-bold hover:text-gold-300 font-mono">8949069404</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <p className="text-gray-400 text-xs">ईमेल एड्रेस:</p>
                  <a href="mailto:advraghuvirsingh5@gmail.com" className="text-white hover:text-gold-300 font-mono">advraghuvirsingh5@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <p className="text-gray-400 text-xs">कार्यकारी समय:</p>
                  <p className="text-white font-medium">सोमवार से शनिवार (10:00 AM - 04:00 PM)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Send Quick Query Form (Span 6) */}
          <div className="lg:col-span-6 bg-legal-dark p-6 rounded border border-gold-950/85 space-y-4">
            <h4 className="font-serif text-white text-base font-bold flex items-center gap-1.5 leading-none">
              <Send className="w-4 h-4 text-gold-400" />
              त्वरित संदेश (Quick Messager)
            </h4>
            
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="query-sent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 bg-gold-950/20 border border-gold-500/20 rounded text-center text-xs space-y-2"
                >
                  <p className="text-gold-300 font-bold">आपका संदेश भेज दिया गया है!</p>
                  <p className="text-gray-400">अधिवक्ता कार्यालय के प्रबंधक जल्द ही आपसे संपर्क करेंगे।</p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 text-[10px] text-white hover:underline cursor-pointer"
                  >
                    नया संदेश भेजें
                  </button>
                </motion.div>
              ) : (
                <motion.form key="query-form" onSubmit={handleContactSubmit} className="space-y-3">
                  <div>
                    <input
                      id="contact-form-name"
                      type="text"
                      required
                      placeholder="आपका नाम *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs font-sans bg-legal-gray border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white outline-none"
                    />
                  </div>
                  <div>
                    <input
                      id="contact-form-mobile"
                      type="tel"
                      required
                      placeholder="मोबाइल नंबर *"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="w-full text-xs font-sans bg-legal-gray border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white outline-none"
                    />
                  </div>
                  <div>
                    <textarea
                      id="contact-form-message"
                      placeholder="आपका प्रश्न (वैकल्पिक)..."
                      rows={2}
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                      className="w-full text-xs font-sans bg-legal-gray border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    id="contact-form-submit-btn"
                    disabled={status === "sending"}
                    className="w-full py-2 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-legal-dark rounded text-xs font-bold transition uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
                  >
                    {status === "sending" ? "प्रसारित हो रहा..." : "संदेश भेजें"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Outer Quick links and legal terms bar */}
        <div className="border-t border-gold-950/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-500">
          
          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6">
            <button type="button" onClick={() => onNavClick("hero")} className="hover:text-gold-400 transition cursor-pointer">होम</button>
            <button type="button" onClick={() => onNavClick("about")} className="hover:text-gold-400 transition cursor-pointer">बायो</button>
            <button type="button" onClick={() => onNavClick("services")} className="hover:text-gold-400 transition cursor-pointer">सेवाएं</button>
            <button type="button" onClick={() => onNavClick("reviews")} className="hover:text-gold-400 transition cursor-pointer">समीक्षाएं</button>
            <button type="button" onClick={() => onNavClick("faq")} className="hover:text-gold-400 transition cursor-pointer">FAQs</button>
          </div>

          {/* Legal references */}
          <div className="flex items-center gap-4 text-gray-500">
            <button
              type="button"
              id="privacy-policy-open-btn"
              onClick={() => openDocModal("गोपनीयता नीति (Privacy Policy)", "privacy")}
              className="hover:text-gold-400 underline transition cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              type="button"
              id="terms-conditions-open-btn"
              onClick={() => openDocModal("नियम व शर्तें (Terms & Conditions)", "terms")}
              className="hover:text-gold-400 underline transition cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 pt-6 border-t border-gold-950/20 text-center text-[11px] text-gray-600 font-sans">
          <span>© {new Date().getFullYear()} अधिवक्ता रघुवीर सिंह | सर्वाधिकार सुरक्षित। एडीजे कोर्ट नोहर (ADJ COURT NOHAR)।</span>
          <br />
          <span className="mt-1 block">Designed & Secured strictly in accordance with Bar Council of India guidelines.</span>
        </div>

      </div>
    </footer>
  );
}
