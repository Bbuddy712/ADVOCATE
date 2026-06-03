/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, onSnapshot, doc, setDoc, updateDoc, deleteDoc, query } from 'firebase/firestore';
import { db } from '../firebase';
import { Appointment, Review, Advocate } from '../types';
import { 
  Calendar, Users, Star, Search, 
  Trash2, ShieldCheck, CalendarClock, 
  Phone, Mail, Plus, Award, User, CheckCircle
} from 'lucide-react';

interface AdminPanelProps {
  onAddLog: (log: string) => void;
}

// Fallback seed advocates if Firestore is initially empty
const SEED_ADVOCATES: Advocate[] = [
  {
    id: "adv_seed_1",
    fullName: "अधिवक्ता शशि सहारण",
    qualification: "B.A., LL.B.",
    experience: 15,
    specialization: "सिविल मामले, पारिवारिक विवाद एवं विधिक परामर्श (Civil, Family & Consulting)",
    mobile: "9667254783",
    email: "shashi.saharan@gmail.com"
  },
  {
    id: "adv_seed_2",
    fullName: "अधिवक्ता बजरंग लाल शर्मा",
    qualification: "B.A., LL.B.",
    experience: 18,
    specialization: "Criminal Cases, Landlord-Property Disputes, Land Revenue",
    mobile: "9461746753",
    email: "bajrang.sharma@gmail.com"
  }
];

export default function AdminPanel({ onAddLog }: AdminPanelProps) {
  // Dual-role State
  const [portalRole, setPortalRole] = useState<"client" | "advocate">("client");

  // Client Filter Info (for matching consultations - no authentication required)
  const [clientName, setClientName] = useState("");
  const [clientMobile, setClientMobile] = useState("");

  // DB Data stores
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [advocates, setAdvocates] = useState<Advocate[]>([]);

  // Search states or filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [selectedAdvocateTab, setSelectedAdvocateTab] = useState<"appointments" | "advocates" | "reviews">("appointments");

  // Add Advocate form state
  const [newAdvName, setNewAdvName] = useState("");
  const [newAdvQual, setNewAdvQual] = useState("");
  const [newAdvExp, setNewAdvExp] = useState<number>(5);
  const [newAdvSpec, setNewAdvSpec] = useState("");
  const [newAdvMobile, setNewAdvMobile] = useState("");
  const [newAdvEmail, setNewAdvEmail] = useState("");
  const [advFormSubmitting, setAdvFormSubmitting] = useState(false);

  // Client Custom Feedback State
  const [clientRating, setClientRating] = useState(5);
  const [clientComment, setClientComment] = useState("");
  const [clientCaseType, setClientCaseType] = useState("सिविल मामले (Civil Lawsuits)");
  const [clientReviewSuccess, setClientReviewSuccess] = useState(false);

  useEffect(() => {
    // Real-time listener for Appointments
    const unsubscribeAppts = onSnapshot(collection(db, "appointments"), (snapshot) => {
      const fetched: Appointment[] = [];
      snapshot.forEach((doc) => {
        fetched.push({ id: doc.id, ...doc.data() } as Appointment);
      });
      setAppointments(fetched.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    });

    // Real-time listener for Reviews
    const unsubscribeReviews = onSnapshot(collection(db, "reviews"), (snapshot) => {
      const fetched: Review[] = [];
      snapshot.forEach((doc) => {
        fetched.push({ id: doc.id, ...doc.data() } as Review);
      });
      setReviews(fetched);
    });

    // Real-time listener for Advocates Panel
    const unsubscribeAdvocates = onSnapshot(collection(db, "advocates"), async (snapshot) => {
      let needsSeeding = false;
      const fetched: Advocate[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        if (doc.id === "adv_seed_1" && data.fullName !== "अधिवक्ता शशि सहारण") {
          needsSeeding = true;
        } else if (doc.id === "adv_seed_2" && data.fullName !== "अधिवक्ता बजरंग लाल शर्मा") {
          needsSeeding = true;
        } else if (doc.id === "adv_seed_3" || doc.id === "adv_seed_4") {
          needsSeeding = true;
        }
        fetched.push({ id: doc.id, ...data } as Advocate);
      });

      // Also seed if some are missing or extra/unexpected seed documents exist
      const hasOldSeeds = fetched.some(adv => adv.id === "adv_seed_3" || adv.id === "adv_seed_4");
      if (fetched.length < SEED_ADVOCATES.length || hasOldSeeds) {
        needsSeeding = true;
      }

      if (fetched.length === 0 || needsSeeding) {
        // If Firestore advocates are entirely empty or have outdated seed values, write/update seed advocates directly
        try {
          for (const adv of SEED_ADVOCATES) {
            const advId = adv.id || "";
            await setDoc(doc(db, "advocates", advId), {
              fullName: adv.fullName,
              qualification: adv.qualification,
              experience: adv.experience,
              specialization: adv.specialization,
              mobile: adv.mobile,
              email: adv.email,
              createdAt: new Date().toISOString()
            });
          }
          // Delete old seed records explicitly to prevent leftover rendering
          await deleteDoc(doc(db, "advocates", "adv_seed_3"));
          await deleteDoc(doc(db, "advocates", "adv_seed_4"));
        } catch (e) {
          console.error("Auto seeding advocates failed:", e);
        }
        // Fallback or immediately local state seed
        setAdvocates(SEED_ADVOCATES);
      } else {
        // Filter out any matching adv_seed_3/4 documents from the locally displayed list if they were briefly returned
        const filtered = fetched.filter(adv => adv.id !== "adv_seed_3" && adv.id !== "adv_seed_4");
        setAdvocates(filtered);
      }
    }, () => {
      setAdvocates(SEED_ADVOCATES);
    });

    return () => {
      unsubscribeAppts();
      unsubscribeReviews();
      unsubscribeAdvocates();
    };
  }, []);

  // No authentication wrappers exist in this system, enabling direct public access.
  const handleClientLogin = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleClientLogout = () => {
    setClientName("");
    setClientMobile("");
  };

  const handlePasscodeLogin = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleGoogleLogin = async () => {};

  const handleAdvocateLogout = async () => {
    onAddLog("Advocate logged out of visual view.");
  };

  // Appointment Status Modification (For Registered Advocate)
  const updateApptStatus = async (apptId: string, newStatus: "approved" | "rejected") => {
    try {
      const docRef = doc(db, "appointments", apptId);
      await updateDoc(docRef, { status: newStatus, updatedAt: new Date().toISOString() });
      alert(`अपॉइंटमेंट स्थिति को '${newStatus === 'approved' ? 'स्वीकृत (Approved)' : 'अस्वीकृत (Rejected)'}' कर दिया गया है।`);
    } catch (error) {
      console.error(error);
      alert("एकीकृत डेटाबेस में स्थिति अपडेट करने में त्रुटि आई।");
    }
  };

  // Associate Advocate Adder Methods
  const handleAddAdvocateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdvName.trim() || !newAdvQual.trim() || !newAdvSpec.trim() || !newAdvMobile.trim()) {
      alert("कृपया आवश्यक सितारे (*) वाले सभी फ़ील्ड अवश्य भरें।");
      return;
    }

    setAdvFormSubmitting(true);
    try {
      const advId = `adv_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`;
      const newAdv: Advocate = {
        fullName: newAdvName.trim(),
        qualification: newAdvQual.trim(),
        experience: Number(newAdvExp),
        specialization: newAdvSpec.trim(),
        mobile: newAdvMobile.trim(),
        email: newAdvEmail.trim(),
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, "advocates", advId), newAdv);
      
      // Reset inputs
      setNewAdvName("");
      setNewAdvQual("");
      setNewAdvExp(5);
      setNewAdvSpec("");
      setNewAdvMobile("");
      setNewAdvEmail("");
      
      alert("नया सहयोगी अधिवक्ता सफलतापूर्वक पैनल सूची में दर्ज कर लिया गया है।");
    } catch (e) {
      console.error("Failed to add partner advocate:", e);
      alert("सलाहकार जोड़ने में विफलता हुई।");
    } finally {
      setAdvFormSubmitting(false);
    }
  };

  const handleDeleteAdvocate = async (advId: string) => {
    if (!confirm("क्या आप वाकई इस सहयोगी अधिवक्ता को पैनल से हटाना चाहते हैं?")) return;
    try {
      await deleteDoc(doc(db, "advocates", advId));
      alert("अधिवक्ता को पैनल सूची से सफलतापूर्वक हटा दिया गया है।");
    } catch (e) {
      console.error(e);
      alert("हटाने में कोई समस्या आई।");
    }
  };

  // Client Write Review Submission
  const handleClientReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientComment.trim()) {
      alert("कृपया अपनी प्रतिक्रिया अवश्य लिखें।");
      return;
    }

    try {
      const reviewId = `rev_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`;
      const newReview: Review = {
        fullName: clientName,
        rating: clientRating,
        comment: clientComment.trim(),
        caseType: clientCaseType,
        date: new Date().toISOString().split('T')[0],
        isApproved: true // Instantly posted via client signed portal for active review usage!
      };

      await setDoc(doc(db, "reviews", reviewId), newReview);
      setClientComment("");
      setClientReviewSuccess(true);
      setTimeout(() => setClientReviewSuccess(false), 3000);
    } catch (error) {
      console.error(error);
      alert("समीक्षा जमा करने में असमर्थ।");
    }
  };

  // Review management actions (For Registered Advocate)
  const approveReviewItem = async (reviewId: string) => {
    try {
      await updateDoc(doc(db, "reviews", reviewId), { isApproved: true });
      alert("समीक्षा को सफलतापूर्वक अनुमोदित किया गया है।");
    } catch (error) {
      console.error(error);
    }
  };

  const deleteReviewItem = async (reviewId: string) => {
    if (!confirm("क्या आप इस समीक्षा को स्थायी रूप से हटाना चाहते हैं?")) return;
    try {
      await deleteDoc(doc(db, "reviews", reviewId));
      alert("समीक्षा हटा दी गई है।");
    } catch (error) {
      console.error(error);
    }
  };

  // Filters for client vs advocate lists
  const myClientAppointments = appointments.filter(appt => 
    appt.mobile.replace(/\s+/g, '').includes(clientMobile.replace(/\s+/g, '')) ||
    appt.fullName.toLowerCase().includes(clientName.toLowerCase())
  );

  const filteredAppointments = appointments.filter(appt => {
    const queryStr = searchQuery.toLowerCase();
    const matchesSearch = 
      appt.fullName.toLowerCase().includes(queryStr) ||
      appt.mobile.includes(queryStr) ||
      appt.city.toLowerCase().includes(queryStr);
    
    const matchesStatus = statusFilter === "all" ? true : appt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <section id="admin-panel" className="py-20 bg-legal-dark relative overflow-hidden min-h-screen">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold-950/15 rounded-full blur-[110px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        
        {/* Toggle between Client Access & Advocate Panel */}
        <div className="flex justify-center mb-10">
          <div className="bg-legal-gray border border-gold-950/80 p-1.5 rounded-md flex gap-2">
            <button
              onClick={() => {
                setPortalRole("client");
              }}
              className={`px-5 py-2 text-xs md:text-sm font-bold tracking-wide rounded transition cursor-pointer ${
                portalRole === "client" 
                  ? "bg-gold-500 text-legal-dark font-extrabold shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              क्लाइंट पोर्टल व ट्रैकिंग (Client Portal)
            </button>
            <button
              onClick={() => {
                setPortalRole("advocate");
              }}
              className={`px-5 py-2 text-xs md:text-sm font-bold tracking-wide rounded transition cursor-pointer ${
                portalRole === "advocate" 
                  ? "bg-gold-500 text-legal-dark font-extrabold shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              अधिवक्ता / एडमिन कंट्रोल पैनल (Advocate / Admin)
            </button>
          </div>
        </div>

        {/* -------------------- CLIENT PORTAL VIEW -------------------- */}
        {portalRole === "client" && (
          <motion.div
            key="client-portal"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 animate-fade-in"
          >
            {/* Consultation lookup controls (No password required) */}
            <div className="bg-legal-gray border border-gold-950 p-6 rounded-md shadow-xl grid grid-cols-1 md:grid-cols-2 gap-6 relative">
              <div className="space-y-1.5">
                <h4 className="font-serif text-white text-base font-bold flex items-center gap-1.5 leading-none">
                  <span className="w-2.5 h-2.5 bg-gold-500 rounded-full inline-block animate-pulse" />
                  अपना परामर्श इतिहास और स्थिति खोजें (Consultation Lookup)
                </h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  नीचे दिए गए फ़ील्ड में अपना नाम या मोबाइल नंबर टाइप करें। यह हमारे डेटाबेस से आपकी बुक की गई अपॉइंटमेंट स्थिति को तुरंत खोजकर प्रदर्शित करेगा।
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 text-xs font-semibold mb-1">आपका नाम (नाम से खोजें)</label>
                  <input
                    type="text"
                    placeholder="उदा: सुमित कस्वां"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-legal-dark border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white text-xs outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-xs font-semibold mb-1">मोबाइल नंबर (फोन से खोजें)</label>
                  <input
                    type="tel"
                    placeholder="उदा: 9414xxxxxx"
                    value={clientMobile}
                    onChange={(e) => setClientMobile(e.target.value)}
                    className="w-full bg-legal-dark border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white text-xs outline-none font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Main Interactive Block for Client */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: My Booked Consultations */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-legal-gray border border-gold-950 p-6 rounded-md">
                  <h4 className="font-serif text-white text-base font-bold mb-4 flex items-center gap-2 border-b border-gold-950 pb-3">
                    <CalendarClock className="w-5 h-5 text-gold-400" />
                    खोज परिणाम: मेरे परामर्श (My Consultations)
                  </h4>

                  {(!clientName.trim() && !clientMobile.trim()) ? (
                    <div className="text-center py-10 space-y-2">
                      <p className="text-gray-400 text-sm">कृपया अपना अपॉइंटमेंट खोजने के लिए ऊपर अपना नाम या मोबाइल नंबर टाइप करें।</p>
                    </div>
                  ) : myClientAppointments.length === 0 ? (
                    <div className="text-center py-10 space-y-2">
                      <p className="text-gray-400 text-sm">इस दर्जकृत विवरण पर वर्तमान में कोई ऑनलाइन परामर्श बुक नहीं पाया गया।</p>
                      <p className="text-gray-500 text-xs leading-relaxed max-w-sm mx-auto">
                        कृपया सही विवरण टाइप करें या मुख्य बुकिंग फ़ॉर्म द्वारा अपॉइंटमेंट स्लॉट बुक करें।
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {myClientAppointments.map((appt) => (
                        <div key={appt.id} className="p-4 bg-legal-dark border border-gold-950/80 rounded flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-1 text-sm">
                            <div className="flex items-center gap-2">
                              <span className="font-serif font-black text-white">{appt.fullName}</span>
                              <span className="text-[10px] uppercase tracking-wider font-semibold text-gold-400 bg-gold-950/40 border border-gold-500/25 px-2 py-0.5 rounded">
                                {appt.caseType.split('(')[0]}
                              </span>
                            </div>
                            <p className="text-gray-400 text-xs">दिनांक: <span className="text-white font-semibold font-mono">{appt.date}</span></p>
                            <p className="text-gray-400 text-xs">विवरण: <span className="text-gray-300 italic">"{appt.description}"</span></p>
                            <p className="text-[11px] text-gray-500 font-mono">भुगतान आईडी: {appt.paymentId || "N/A"}</p>
                          </div>

                          <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end border-t md:border-0 border-gold-950/30 pt-3 md:pt-0">
                            <div>
                              <span className="text-gray-500 text-[10px] block font-sans">भुगतान स्थिति:</span>
                              <span className={`text-xs font-bold uppercase font-mono ${
                                appt.paymentStatus === 'success' ? 'text-green-400' : 'text-yellow-400'
                              }`}>
                                {appt.paymentStatus === 'success' ? 'DEPOSITED (सफल)' : 'PENDING'}
                              </span>
                            </div>

                            <div className="text-right">
                              <span className="text-gray-500 text-[10px] block font-sans">अपॉइंटमेंट स्थिति:</span>
                              <span className={`px-2.5 py-0.5 rounded text-[11px] uppercase font-bold tracking-wider ${
                                appt.status === 'approved' 
                                  ? 'bg-green-500/10 border border-green-500/35 text-green-400' 
                                  : appt.status === 'rejected'
                                  ? 'bg-red-500/10 border border-red-500/35 text-red-400'
                                  : 'bg-yellow-500/10 border border-yellow-500/35 text-yellow-500'
                              }`}>
                                {appt.status === 'approved' ? 'स्वीकृत' : appt.status === 'rejected' ? 'अस्वीकृत' : 'जांच के अधीन'}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Associate Advocate directory for Client */}
                <div className="bg-legal-gray border border-gold-950 p-6 rounded-md">
                  <h4 className="font-serif text-white text-base font-bold mb-4 flex items-center gap-2 border-b border-gold-950 pb-3">
                    <Users className="w-5 h-5 text-gold-400" />
                    हमारे विधिक सहयोगी पैनल (Associated Advocate Directory)
                  </h4>
                  <p className="text-gray-500 text-xs md:text-sm mb-6">
                    अधिवक्ता रघुवीर सिंह के विधिक पैनल में शामिल वरिष्ठ कानूनी विशेषज्ञ जिनकी सेवाएं आपके मार्गदर्शन के लिए उपलब्ध हैं:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {advocates.map((adv) => (
                      <div key={adv.id} className="p-4 bg-legal-dark border border-gold-950/70 hover:border-gold-500/20 rounded-md flex items-start gap-3">
                        <div className="w-9 h-9 rounded bg-gold-950/80 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0 mt-0.5">
                          <Award className="w-4 h-4" />
                        </div>
                        <div className="space-y-1.5">
                          <div>
                            <h5 className="text-white text-sm font-bold font-serif">{adv.fullName}</h5>
                            <span className="text-[10px] text-gold-400 uppercase tracking-wider font-semibold block">{adv.qualification} ({adv.experience} वर्ष अनुभव)</span>
                          </div>
                          <p className="text-gray-450 text-[11px] font-sans block bg-legal-gray/50 px-2 py-0.5 rounded border border-gold-950/40 text-gray-300">
                            {adv.specialization}
                          </p>
                          <div className="flex flex-col gap-0.5 text-[10px] text-gray-500 font-mono">
                            <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-gold-400/70" /> {adv.mobile}</span>
                            {adv.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-gold-400/70" /> {adv.email}</span>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Write review directly on portal (Satisfying user review system) */}
              <div className="lg:col-span-1">
                <div className="bg-legal-gray border-2 border-gold-950 p-6 rounded-md shadow-lg space-y-4">
                  <div className="border-b border-gold-950 pb-3">
                    <h4 className="font-serif text-white text-base font-bold flex items-center gap-1.5">
                      <Star className="w-5 h-5 text-gold-400 fill-current" />
                      अपना परामर्श समीक्षा लिखें
                    </h4>
                    <p className="text-gray-500 text-[11px] mt-1 leading-snug">
                      रघुवीर सिंह जी से विधिक राय लेने के बाद, आप अपनी ईमानदार समीक्षा सीधे हमारे बोर्ड पर प्रकाशित कर सकते हैं।
                    </p>
                  </div>

                  {clientReviewSuccess ? (
                    <div className="text-center py-6 space-y-3">
                      <div className="w-10 h-10 rounded-full border border-green-500 text-green-400 bg-green-500/10 flex items-center justify-center mx-auto">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      <p className="text-white text-xs font-bold">समीक्षा सफलतापूर्वक बोर्ड पर पोस्ट कर दी गई है!</p>
                      <p className="text-gray-500 text-[10px]">समीक्षाओं की सूची तुरंत अद्यतित कर दी गई है। धन्यवाद!</p>
                    </div>
                  ) : (
                    <form onSubmit={handleClientReviewSubmit} className="space-y-4">
                      <div>
                        <label className="block text-gray-400 text-xs font-semibold mb-1">आपका पूरा नाम *</label>
                        <input
                          type="text"
                          required
                          placeholder="उदा: सुमित कस्वां"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full bg-legal-dark border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white text-xs outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-400 text-xs font-semibold mb-1">रेटिंग दें *</label>
                        <div className="flex gap-1.5">
                          {Array.from({ length: 5 }).map((_, idx) => {
                            const val = idx + 1;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setClientRating(val)}
                                className="text-gold-400 focus:outline-none cursor-pointer"
                              >
                                <Star className={`w-5 h-5 ${val <= clientRating ? "fill-current text-gold-400" : "text-gray-600"}`} />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-gray-400 text-xs font-semibold mb-1.5">विवाद का प्रकार *</label>
                        <select
                          value={clientCaseType}
                          onChange={(e) => setClientCaseType(e.target.value)}
                          className="w-full bg-legal-dark border border-gold-950 focus:border-gold-500 rounded p-2.5 text-white text-xs outline-none cursor-pointer"
                        >
                          <option value="सिविल मामले (Civil Lawsuits)">सिविल मामले</option>
                          <option value="आपराधिक मामले (Criminal Defense)">आपराधिक मामले</option>
                          <option value="भूमि विवाद (Land Disputes)">भूमि विवाद</option>
                          <option value="पारिवारिक विवाद (Family Disputes)">पारिवारिक विवाद</option>
                          <option value="संपत्ति विवाद (Property Disputes)">संपत्ति विवाद</option>
                          <option value="उत्तराधिकार एवं वसीयत">उत्तराधिकार एवं वसीयत</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-gray-400 text-xs font-semibold mb-1">अनुभव एवं टिप्पणी *</label>
                        <textarea
                          required
                          rows={3}
                          value={clientComment}
                          onChange={(e) => setClientComment(e.target.value)}
                          placeholder="अपनी कानूनी राय या केस सम्बन्धी अनुभव के बारे में यहाँ संक्षेप में दर्ज करें..."
                          className="w-full bg-legal-dark border border-gold-950 focus:border-gold-500 rounded p-2.5 text-white text-xs outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 text-legal-dark text-xs font-extrabold uppercase rounded shadow tracking-wide cursor-pointer flex items-center justify-center gap-1"
                      >
                        समीक्षा प्रकाशित करें
                      </button>
                    </form>
                  )}
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* -------------------- ADMIN / ADVOCATE UNRESTRICTED PANEL -------------------- */}
        {portalRole === "advocate" && (
          <motion.div
            key="advocate-dashboard"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Dashboard Control Strip */}
            <div className="bg-legal-gray border border-gold-950 p-6 rounded-md flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-gold-950 border border-gold-500/40 flex items-center justify-center text-gold-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-lg md:text-xl text-white font-bold leading-none">अधिवक्ता मास्टर सुइट</h3>
                    <span className="px-2 py-0.5 bg-gold-500/15 border border-gold-500/40 text-gold-300 text-[10px] rounded uppercase font-bold tracking-widest font-mono">ADMIN WORKSPACE</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-1">
                    जिला न्यायालय नोहर क्षेत्र के मुकदमों, सहयोगियों व फीडबैक को नियंत्रित करें। (लॉगिन प्रणाली हटा दी गई है)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-gray-500 text-xs font-sans italic bg-legal-dark/50 px-3 py-1.5 border border-gold-950 rounded">
                  पूर्ण नियंत्रण मोड (Master Admin Mode)
                </span>
              </div>
            </div>

            {/* Dashboard Selection Tabs */}
            <div className="flex border-b border-gold-950/60 pb-[1.5px] items-center gap-4 text-xs md:text-sm font-semibold">
              <button
                onClick={() => setSelectedAdvocateTab("appointments")}
                className={`py-2 px-3 border-b-2 font-serif font-black flex items-center gap-2 cursor-pointer ${
                  selectedAdvocateTab === "appointments" ? "border-gold-500 text-gold-400" : "border-transparent text-gray-500 hover:text-white"
                }`}
              >
                <Calendar className="w-4 h-4" /> नियुक्तियां ({appointments.length})
              </button>
              <button
                onClick={() => setSelectedAdvocateTab("advocates")}
                className={`py-2 px-3 border-b-2 font-serif font-black flex items-center gap-2 cursor-pointer ${
                  selectedAdvocateTab === "advocates" ? "border-gold-500 text-gold-400" : "border-transparent text-gray-500 hover:text-white"
                }`}
              >
                <Users className="w-4 h-4" /> सहयोगी अधिवक्ता पैनल ({advocates.length})
              </button>
              <button
                onClick={() => setSelectedAdvocateTab("reviews")}
                className={`py-2 px-3 border-b-2 font-serif font-black flex items-center gap-2 cursor-pointer ${
                  selectedAdvocateTab === "reviews" ? "border-gold-500 text-gold-400" : "border-transparent text-gray-500 hover:text-white"
                }`}
              >
                <Star className="w-4 h-4" /> समीक्षा मॉडरेशन ({reviews.length})
              </button>
            </div>

            {/* TAB CONTAINER FLOW */}
            <AnimatePresence mode="wait">
              
              {/* TAB 1: Appointments Board */}
              {selectedAdvocateTab === "appointments" && (
                <motion.div
                  key="appointments-section"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Search and Filters */}
                  <div className="bg-legal-gray border border-gold-950 p-4 rounded-md flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:max-w-sm">
                      <Search className="absolute top-3 left-3 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        placeholder="क्लाइंट का नाम, फोन या शहर से खोजें..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-legal-dark border border-gold-950/80 focus:border-gold-500 rounded pl-10 pr-4 py-2.5 text-white text-xs outline-none"
                      />
                    </div>

                    <div className="flex gap-2 shrink-0">
                      {(["all", "pending", "approved", "rejected"] as const).map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setStatusFilter(filter)}
                          className={`px-3 py-1.5 rounded text-xs font-semibold uppercase cursor-pointer transition ${
                            statusFilter === filter
                              ? "bg-gold-500 text-legal-dark"
                              : "bg-legal-dark text-gray-400 hover:text-white border border-gold-950/60"
                          }`}
                        >
                          {filter === "all" ? "सभी" : filter === "pending" ? "विचाराधीन" : filter === "approved" ? "स्वीकृत" : "अस्वीकृत"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* List Grid */}
                  {filteredAppointments.length === 0 ? (
                    <div className="text-center py-16 bg-legal-gray border border-gold-950/40 rounded-md">
                      <p className="text-gray-500 text-sm">कोई अपॉइंटमेंट रिकॉर्ड मेल नहीं खाता।</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredAppointments.map((appt) => (
                        <div key={appt.id} className="bg-legal-gray border border-gold-950 p-6 rounded-md space-y-4 hover:border-gold-500/20 transition duration-300 relative">
                          <div className="flex justify-between items-start gap-3">
                            <div>
                              <h4 className="font-serif text-lg font-bold text-white leading-tight">{appt.fullName}</h4>
                              <span className="text-gold-500 text-[10px] uppercase font-sans tracking-widest block mt-1">{appt.caseType}</span>
                            </div>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wider font-semibold uppercase ${
                              appt.paymentStatus === 'success' ? 'bg-green-500/10 border border-green-500/35 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                            }`}>
                              {appt.paymentStatus === 'success' ? 'Deposited' : 'Pending'}
                            </span>
                          </div>

                          <div className="h-[1px] bg-gold-950/50" />

                          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-gray-400 font-sans">
                            <div>
                              <p className="text-[10px] text-gray-500 block">मोबाइल नंबर:</p>
                              <p className="text-white font-mono font-bold mt-0.5">{appt.mobile}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-gray-500 block">ईमेल आईडी:</p>
                              <p className="text-white font-mono mt-0.5 max-w-[150px] truncate">{appt.email}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-gray-500 block">अपॉइंटमेंट तिथि:</p>
                              <p className="text-white font-mono font-semibold mt-0.5">{appt.date}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-gray-500 block">शहर / स्थान:</p>
                              <p className="text-white mt-0.5">{appt.city}</p>
                            </div>
                          </div>

                          <div className="p-3 bg-legal-dark/90 border border-gold-950/60 rounded text-xs space-y-1">
                            <span className="text-gray-500 text-[10px] font-semibold uppercase block">मामले का विवरण (Description):</span>
                            <p className="text-gray-300 leading-relaxed italic">"{appt.description}"</p>
                          </div>

                          {/* Action Controllers */}
                          <div className="flex items-center justify-between gap-4 border-t border-gold-950/40 pt-4.5">
                            <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ${
                              appt.status === 'approved' 
                                ? 'bg-green-500/10 text-green-400 border border-green-500/35' 
                                : appt.status === 'rejected'
                                ? 'bg-red-500/10 text-red-400 border border-red-500/35'
                                : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/35'
                            }`}>
                              स्थिति: {appt.status === 'approved' ? 'स्वीकृत' : appt.status === 'rejected' ? 'अस्वीकृत' : 'विचाराधीन'}
                            </span>

                            {appt.status === "pending" && (
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => updateApptStatus(appt.id!, "approved")}
                                  className="p-1 px-3.5 bg-green-500 hover:bg-green-400 text-legal-dark text-[11px] font-extrabold rounded tracking-wider uppercase transition cursor-pointer"
                                >
                                  स्वीकृत
                                </button>
                                <button
                                  onClick={() => updateApptStatus(appt.id!, "rejected")}
                                  className="p-1 px-3.5 bg-red-600 hover:bg-red-500 text-white text-[11px] font-extrabold rounded tracking-wider uppercase transition cursor-pointer"
                                >
                                  अस्वीकृत
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 2: Dynamic Advocate Panel Manager (The core required addition) */}
              {selectedAdvocateTab === "advocates" && (
                <motion.div
                  key="advocates-section"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  {/* Left block: Form to Add Other Advocates (Span 5) */}
                  <div className="lg:col-span-5 bg-legal-gray border-2 border-gold-950 p-6 rounded-md shadow-lg h-fit space-y-4">
                    <div className="border-b border-gold-950 pb-3 flex items-center gap-2">
                      <Plus className="w-5 h-5 text-gold-400" />
                      <h4 className="font-serif text-white text-base font-bold">सहयोगी अधिवक्ता पंजीकृत करें</h4>
                    </div>

                    <form onSubmit={handleAddAdvocateSubmit} className="space-y-4 text-xs">
                      <div>
                        <label className="block text-gray-300 font-semibold mb-1">पूरा नाम (सहयोगी का) *</label>
                        <input
                          type="text"
                          required
                          placeholder="उदा: अधिवक्ता सुरेन्द्र सिंह राठौड़"
                          value={newAdvName}
                          onChange={(e) => setNewAdvName(e.target.value)}
                          className="w-full bg-legal-dark border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-gray-300 font-semibold mb-1">शैक्षणिक योग्यता *</label>
                          <input
                            type="text"
                            required
                            placeholder="B.A., LL.B., DLL"
                            value={newAdvQual}
                            onChange={(e) => setNewAdvQual(e.target.value)}
                            className="w-full bg-legal-dark border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-300 font-semibold mb-1">अनुभव (वर्ष) *</label>
                          <input
                            type="number"
                            required
                            min={1}
                            placeholder="8"
                            value={String(newAdvExp)}
                            onChange={(e) => setNewAdvExp(Number(e.target.value))}
                            className="w-full bg-legal-dark border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white outline-none font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-gray-300 font-semibold mb-1">विशिष्टता / विशेषज्ञता क्षेत्र *</label>
                        <input
                          type="text"
                          required
                          placeholder="उदा: राजस्व राजस्व, आपराधिक व फौजदारी मामले"
                          value={newAdvSpec}
                          onChange={(e) => setNewAdvSpec(e.target.value)}
                          className="w-full bg-legal-dark border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-gray-300 font-semibold mb-1">मोबाइल नंबर *</label>
                          <input
                            type="tel"
                            required
                            placeholder="94145xxxxx"
                            value={newAdvMobile}
                            onChange={(e) => setNewAdvMobile(e.target.value)}
                            className="w-full bg-legal-dark border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white outline-none font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-300 font-semibold mb-1">ईमेल एड्रेस (वैकल्पिक)</label>
                          <input
                            type="email"
                            placeholder="mail@advocates.com"
                            value={newAdvEmail}
                            onChange={(e) => setNewAdvEmail(e.target.value)}
                            className="w-full bg-legal-dark border border-gold-950/80 focus:border-gold-500 rounded p-2.5 text-white outline-none font-mono"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={advFormSubmitting}
                        className="w-full py-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-legal-dark text-xs font-black uppercase rounded shadow-lg transition tracking-wider cursor-pointer"
                      >
                        {advFormSubmitting ? "पंजीकरण चालू है..." : "अधिवक्ता जोड़ें (Save Advocate)"}
                      </button>
                    </form>
                  </div>

                  {/* Right block: Live registered advocates lists (Span 7) */}
                  <div className="lg:col-span-7 bg-legal-gray border border-gold-950/80 p-6 rounded-md">
                    <h4 className="font-serif text-white text-base font-bold mb-4 flex items-center gap-1.5 border-b border-gold-950/60 pb-3">
                      <Users className="w-5 h-5 text-gold-400" />
                      सक्रिय पैनल अधिवक्ता (Registered Directory Partners)
                    </h4>

                    {advocates.length === 0 ? (
                      <p className="text-gray-500 text-center py-10">कोई वकील सम्बद्ध नहीं मिला।</p>
                    ) : (
                      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                        {advocates.map((adv) => (
                          <div key={adv.id} className="p-4 bg-legal-dark border border-gold-950/50 rounded flex items-start justify-between gap-4">
                            <div className="flex gap-3">
                              <div className="w-10 h-10 rounded bg-gold-950/60 border border-gold-500/25 text-gold-400 flex items-center justify-center shrink-0 mt-0.5">
                                <Award className="w-5 h-5" />
                              </div>
                              <div className="space-y-1">
                                <p className="text-white text-sm font-bold font-serif">{adv.fullName}</p>
                                <p className="text-[10px] text-gold-400 uppercase font-sans tracking-wide font-semibold">
                                  {adv.qualification} • {adv.experience} वर्ष वकालत अभ्यास
                                </p>
                                <p className="text-xs text-gray-300 leading-relaxed font-sans">{adv.specialization}</p>
                                <div className="flex items-center gap-3 text-[10px] font-mono text-gray-500">
                                  <span className="flex items-center gap-0.5"><Phone className="w-3.5 h-3.5" /> {adv.mobile}</span>
                                  {adv.email && <span className="flex items-center gap-0.5"><Mail className="w-3.5 h-3.5" /> {adv.email}</span>}
                                </div>
                              </div>
                            </div>

                            {/* Delete advocate button */}
                            <button
                              onClick={() => handleDeleteAdvocate(adv.id!)}
                              className="w-8 h-8 rounded border border-red-950 bg-red-950/10 hover:bg-red-900/10 text-red-400/80 hover:text-red-400 flex items-center justify-center transition cursor-pointer"
                              title="हटाएं"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* TAB 3: Reviews queue moderation */}
              {selectedAdvocateTab === "reviews" && (
                <motion.div
                  key="reviews-section"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="bg-legal-gray border border-gold-950/80 p-6 rounded-md">
                    <h4 className="font-serif text-white text-base font-bold mb-4 flex items-center gap-1.5 border-b border-gold-950/60 pb-3">
                      <Star className="w-5 h-5 text-gold-400" />
                      समस्त वक्ता समीक्षा संदर्भ (Client Reviews Workspace)
                    </h4>

                    {reviews.length === 0 ? (
                      <p className="text-gray-500 text-center py-10">डेटाबेस में कोई समीक्षा प्राप्त नहीं हुई।</p>
                    ) : (
                      <div className="space-y-4">
                        {reviews.map((rev) => (
                          <div key={rev.id} className="p-4 bg-legal-dark border border-gold-950/60 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-serif font-black text-white text-sm">{rev.fullName}</span>
                                <span className="text-[10px] tracking-wider text-gold-400 uppercase bg-gold-950/40 px-2 py-0.5 rounded border border-gold-500/20 font-semibold">{rev.caseType}</span>
                              </div>
                              <p className="text-gray-400 text-xs italic">"{rev.comment}"</p>
                              
                              <div className="flex items-center gap-2 mt-2">
                                <div className="flex text-gold-400">
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className={`w-3 h-3 ${i < rev.rating ? "fill-current" : "text-gray-700"}`} />
                                  ))}
                                </div>
                                <span className="text-gray-600 text-[10px] font-mono">{rev.date}</span>
                                <span className={`text-[9px] font-bold uppercase ${
                                  rev.isApproved ? "text-green-400" : "text-yellow-400"
                                }`}>
                                  Status: {rev.isApproved ? "Approved (प्रकाशित)" : "Pending (जांच के अधीन)"}
                                </span>
                              </div>
                            </div>

                            {/* Control Actions */}
                            <div className="flex items-center gap-2 self-end sm:self-center">
                              {!rev.isApproved && (
                                <button
                                  onClick={() => approveReviewItem(rev.id!)}
                                  className="px-3 py-1 bg-green-500 hover:bg-green-400 text-legal-dark font-extrabold text-[10px] rounded uppercase tracking-wider transition cursor-pointer"
                                >
                                  अनुमोदित करें
                                </button>
                              )}
                              <button
                                onClick={() => deleteReviewItem(rev.id!)}
                                className="w-7 h-7 rounded border border-red-950 hover:border-red-500 text-red-500/80 hover:text-red-400 flex items-center justify-center transition cursor-pointer"
                                title="समीक्षा हटाएं"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </section>
  );
}
