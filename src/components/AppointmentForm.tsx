/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { doc, setDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError } from '../firebase';
import { Appointment, OperationType } from '../types';
import { Calendar, Clock, MapPin, Phone, User, BookOpen, AlertCircle, CheckCircle, FileText, Printer, ArrowLeft, CreditCard, Landmark, Smartphone } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AppointmentFormProps {
  initialServiceSelected: string;
  onClearInitialService: () => void;
}

const CASE_TYPES = [
  "सिविल मामले (Civil Lawsuits)",
  "आपराधिक मामले (Criminal Defense)",
  "भूमि विवाद (Land Disputes)",
  "पारिवारिक विवाद (Family Disputes)",
  "संपत्ति विवाद (Property Disputes)",
  "उत्तराधिकार एवं वसीयत (Inheritance)",
  "जमानत एवं आपराधिक बचाव",
  "दस्तावेज़ सत्यापन (Doc Verification)",
  "कानूनी परामर्श (Legal Advice)"
];

const TIME_SLOTS = [
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 01:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM"
];

function generateId(prefix: string): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let rand = '';
  for (let i = 0; i < 8; i++) {
    rand += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `${prefix}_${Date.now()}`;
}

export default function AppointmentForm({ initialServiceSelected, onClearInitialService }: AppointmentFormProps) {
  // Booking Form State
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    city: '',
    caseType: '',
    description: '',
    date: '',
    timeSlot: '10:00 AM - 04:00 PM'
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [activeStep, setActiveStep] = useState<"fill_form" | "payment_gateway" | "success">("fill_form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdBookingId, setCreatedBookingId] = useState<string | null>(null);
  
  // Simulated Payment State
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking">("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [selectedBank, setSelectedBank] = useState("SBI");
  const [paymentProcessText, setPaymentProcessText] = useState("");

  const [confirmedBookingData, setConfirmedBookingData] = useState<Appointment | null>(null);

  useEffect(() => {
    if (initialServiceSelected) {
      setFormData(prev => ({ ...prev, caseType: initialServiceSelected }));
      setFormErrors(prev => ({ ...prev, caseType: "" }));
    }
  }, [initialServiceSelected]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = "कृपया अपना पूरा नाम भरें।";
    if (!formData.mobile.trim()) {
      errors.mobile = "कृपया अपना मोबाइल नंबर भरें।";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile.trim())) {
      errors.mobile = "कृपया एक वैध 10-अंकीय भारतीय मोबाइल नंबर दर्ज करें।";
    }
    // Email removed from form; keep optional in data
    if (!formData.city.trim()) errors.city = "कृपया अपना शहर भरें।";
    if (!formData.caseType) errors.caseType = "कृपया अपने कानूनी मामले का चयन करें।";
    if (!formData.description.trim()) errors.description = "कृपया अपनी समस्या का संक्षिप्त विवरण प्रदान करें।";
    if (!formData.date) errors.date = "कृपया परामर्श की वांछित तिथि चुनें।";

    // Date check: must be in the future
    if (formData.date) {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        errors.date = "तारीख आज या भविष्य की होनी चाहिए।";
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setActiveStep("payment_gateway");
  };

  const processSimulatedPayment = async () => {
    // Payment validation
    const errors: string[] = [];
    if (paymentMethod === "upi" && !upiId.trim().includes("@")) {
      alert("कृपया एक वैध UPI आईडी दर्ज करें (जैसे index@upi)");
      return;
    }
    if (paymentMethod === "card" && (cardNumber.replace(/\s/g, '').length < 16 || !cardExpiry || cardCvv.length < 3)) {
      alert("कृपया कार्ड विवरण सही ढंग से भरें");
      return;
    }

    setIsSubmitting(true);
    setPaymentProcessText("रेज़रपे सुरक्षित बैंक गेटवे से जुड़ रहा है...");
    
    setTimeout(() => {
      setPaymentProcessText("परामर्श राशि ₹500 प्रसंस्कृत की जा रही है...");
    }, 1200);

    setTimeout(async () => {
      setPaymentProcessText("अंतिम सत्यापन किया जा रहा है...");
      try {
        const appointmentId = generateId("APPT");
        const transactionId = generateId("pay");
        
        const appointmentRecord: Appointment = {
          fullName: formData.fullName,
          mobile: formData.mobile,
          email: formData.email,
          city: formData.city,
          caseType: formData.caseType,
          description: formData.description,
          date: formData.date,
          timeSlot: formData.timeSlot,
          amount: 500,
          paymentId: transactionId,
          paymentStatus: "success",
          paymentMethod: paymentMethod.toUpperCase(),
          status: "pending",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        // Strict validation integration check
        await setDoc(doc(db, "appointments", appointmentId), appointmentRecord);
        
        setCreatedBookingId(appointmentId);
        setConfirmedBookingData(appointmentRecord);
        setIsSubmitting(false);
        setActiveStep("success");
        onClearInitialService();
        
        // Trigger celebratory premium confetti trigger
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#b57c21', '#d6af5f', '#ffffff']
        });
        
      } catch (error) {
        setIsSubmitting(false);
        handleFirestoreError(error, OperationType.WRITE, `appointments`);
      }
    }, 2500);
  };

  const printInvoice = () => {
    window.print();
  };

  return (
    <section id="book-consultation" className="py-24 bg-legal-gray relative overflow-hidden">
      {/* Visual glowing frame backgrounds */}
      <div className="absolute top-1/4 right-[2%] w-[250px] h-[250px] bg-gold-950/10 rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[2%] w-[250px] h-[250px] bg-gold-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <span className="font-serif text-gold-400 text-sm md:text-md uppercase tracking-widest font-semibold">ऑनलाइन परामर्श बुकिंग</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-bold tracking-tight mt-2">
            अधिवक्ता परामर्श अपॉइंटमेंट
          </h2>
          <p className="text-gray-400 mt-3 text-sm md:text-base">
            नीचे दिए गए फ़ॉर्म को भरें और ₹500 अग्रिम शुल्क जमा करके अपनी विश्वसनीय स्लाट सुनिश्चित करें।
          </p>
          <div className="w-16 h-1 bg-gold-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Progress Tracker */}
        <div className="flex items-center justify-center gap-4 mb-10 max-w-md mx-auto text-sm font-semibold">
          <div className="flex items-center gap-2">
            <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs ${activeStep === "fill_form" ? "bg-gold-500 text-legal-dark" : "bg-gold-950/60 text-gold-300 border border-gold-400/40"}`}>1</span>
            <span className={activeStep === "fill_form" ? "text-gold-300" : "text-gray-500"}>विवरण भरें</span>
          </div>
          <div className="w-12 h-[2px] bg-gold-950" />
          <div className="flex items-center gap-2">
            <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs ${activeStep === "payment_gateway" ? "bg-gold-500 text-legal-dark" : "bg-gold-950/60 text-gold-300 border border-gold-400/40"}`}>2</span>
            <span className={activeStep === "payment_gateway" ? "text-gold-300" : "text-gray-500"}>भुगतान</span>
          </div>
          <div className="w-12 h-[2px] bg-gold-950" />
          <div className="flex items-center gap-2">
            <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs ${activeStep === "success" ? "bg-gold-500 text-legal-dark pointer-events-none" : "bg-gold-950/60 text-gold-300 border border-gold-400/40"}`}>3</span>
            <span className={activeStep === "success" ? "text-gold-300 font-bold" : "text-gray-500"}>पुष्टि</span>
          </div>
        </div>

        <div className="bg-legal-dark p-6 md:p-10 rounded-md border border-gold-950 shadow-2xl relative gold-glow">
          {/* Accent Gold Stripe */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-700 via-gold-400 to-gold-700 rounded-t-md" />

          <AnimatePresence mode="wait">
            {activeStep === "fill_form" && (
              <motion.form
                key="step1-form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                onSubmit={handleFormSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="block text-gray-300 text-sm font-semibold flex items-center gap-2">
                      <User className="w-4 h-4 text-gold-400" /> पूरा नाम *
                    </label>
                    <input
                      id="input-fullName"
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="नाम दर्ज़ करें"
                      className="w-full bg-legal-gray border border-gold-950/80 focus:border-gold-500 rounded p-3 text-white outline-none transition"
                    />
                    {formErrors.fullName && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.fullName}</p>}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1">
                    <label className="block text-gray-300 text-sm font-semibold flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gold-400" /> मोबाइल नंबर *
                    </label>
                    <input
                      id="input-mobile"
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      placeholder="10-अंकीय मोबाइल"
                      maxLength={10}
                      className="w-full bg-legal-gray border border-gold-950/80 focus:border-gold-500 rounded p-3 text-white outline-none transition"
                    />
                    {formErrors.mobile && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.mobile}</p>}
                  </div>

                  {/* Email field removed as per request */}

                  {/* City */}
                  <div className="space-y-1">
                    <label className="block text-gray-300 text-sm font-semibold flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gold-400" /> शहर / स्थान *
                    </label>
                    <input
                      id="input-city"
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="जैसे लखनऊ, नई दिल्ली आदि"
                      className="w-full bg-legal-gray border border-gold-950/80 focus:border-gold-500 rounded p-3 text-white outline-none transition"
                    />
                    {formErrors.city && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.city}</p>}
                  </div>

                  {/* Case Type selection */}
                  <div className="space-y-1">
                    <label className="block text-gray-300 text-sm font-semibold flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-gold-400" /> मामला चुनें *
                    </label>
                    <select
                      id="input-caseType"
                      name="caseType"
                      value={formData.caseType}
                      onChange={handleInputChange}
                      className="w-full bg-legal-gray border border-gold-950/80 focus:border-gold-500 rounded p-3 text-white outline-none transition cursor-pointer"
                    >
                      <option value="">मामले का प्रकार चुनें</option>
                      {CASE_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    {formErrors.caseType && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.caseType}</p>}
                  </div>

                  {/* Preferred Date */}
                  <div className="space-y-1">
                    <label className="block text-gray-300 text-sm font-semibold flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gold-400" /> पसंदीदा तिथि *
                    </label>
                    <input
                      id="input-date"
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-legal-gray border border-gold-950/80 focus:border-gold-500 rounded p-3 text-white outline-none transition cursor-pointer"
                    />
                    {formErrors.date && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.date}</p>}
                  </div>

                  {/* Problem Description */}
                  <div className="space-y-1 md:col-span-2">
                    <label className="block text-gray-300 text-sm font-semibold flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gold-400" /> समस्या का विवरण *
                    </label>
                    <textarea
                      id="input-description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="कृपया अपनी समस्या का विवरण लिखें ताकि अधिवक्ता उचित मार्गदर्शन कर सकें..."
                      className="w-full bg-legal-gray border border-gold-950/80 focus:border-gold-500 rounded p-3 text-white outline-none transition"
                    />
                    {formErrors.description && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.description}</p>}
                  </div>
                </div>

                <div className="pt-4 border-t border-gold-950/60 flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <span className="text-gray-500 text-xs text-left">सत्र परामर्श अग्रिम शुल्क:</span>
                    <p className="text-white text-xl font-bold flex items-center gap-1.5 leading-none mt-1">
                      <span className="text-gold-400 font-serif">₹500.00</span>
                      <span className="text-gray-500 text-xs font-normal font-sans">(सिर्फ पांच सौ रुपये)</span>
                    </p>
                  </div>
                  <button
                    type="submit"
                    id="submit-form-next-btn"
                    className="px-8 py-3.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-legal-dark font-bold rounded-md shadow-lg shadow-gold-500/10 cursor-pointer flex items-center gap-2 border border-gold-300"
                  >
                    पेमेंट गेटवे की ओर बढ़ें
                    <span>→</span>
                  </button>
                </div>
              </motion.form>
            )}

            {activeStep === "payment_gateway" && (
              <motion.div
                key="step2-payment"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="max-w-md mx-auto"
              >
                {/* Razorpay Mock Header */}
                <div className="bg-legal-gray border border-gold-950 p-4 rounded mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold-950 border border-gold-300 flex items-center justify-center text-gold-400 font-serif font-black text-sm">
                      र
                    </div>
                    <div>
                      <h4 className="text-white text-sm font-semibold tracking-wide">अधिवक्ता रघुवीर सिंह</h4>
                      <p className="text-gray-500 text-xs">सुरक्षित रेज़रपे (Razorpay) गेटवे</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-500 text-[10px] uppercase block">भुगतान हेतु राशि</span>
                    <span className="text-gold-300 text-lg font-mono font-bold">₹500.00</span>
                  </div>
                </div>

                <p className="text-gray-400 text-xs mb-4 text-center">
                  नीचे अपनी सुविधानुसार UPI, कार्ड या नेट बैंकिंग विकल्प चुनें:
                </p>

                {/* Tab buttons */}
                <div className="flex border border-gold-950 rounded-md mb-6 overflow-hidden">
                  <button
                    type="button"
                    id="payment-tab-upi"
                    onClick={() => setPaymentMethod("upi")}
                    className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${paymentMethod === "upi" ? "bg-gold-500/15 text-gold-300 border-b border-gold-400" : "bg-legal-gray text-gray-500 hover:text-gray-300"}`}
                  >
                    <Smartphone className="w-4 h-4" /> UPI भुगतान
                  </button>
                  <button
                    type="button"
                    id="payment-tab-card"
                    onClick={() => setPaymentMethod("card")}
                    className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${paymentMethod === "card" ? "bg-gold-500/15 text-gold-300 border-b border-gold-400" : "bg-legal-gray text-gray-500 hover:text-gray-300"}`}
                  >
                    <CreditCard className="w-4 h-4" /> डेबिट / क्रेडिट
                  </button>
                  <button
                    type="button"
                    id="payment-tab-netbanking"
                    onClick={() => setPaymentMethod("netbanking")}
                    className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${paymentMethod === "netbanking" ? "bg-gold-500/15 text-gold-300 border-b border-gold-400" : "bg-legal-gray text-gray-500 hover:text-gray-300"}`}
                  >
                    <Landmark className="w-4 h-4" /> नेट बैंकिंग
                  </button>
                </div>

                {/* Form contents based on selection */}
                <div className="bg-legal-gray/50 border border-gold-950 p-6 rounded-md mb-6 space-y-4">
                  {paymentMethod === "upi" && (
                    <div className="space-y-3">
                      <label className="block text-gray-300 text-xs font-bold uppercase tracking-wider">
                        अपनी UPI आईडी दर्ज करें *
                      </label>
                      <input
                        id="payment-upi-id"
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="उदा: client@upi, anyname@okaxis"
                        className="w-full bg-legal-dark border border-gold-950 focus:border-gold-500 rounded p-3 text-white text-sm outline-none transition"
                      />
                      <span className="text-gray-500 text-[10px] block leading-relaxed">
                        * PhonePe, GPay, Paytm, BHIM आदि ऐप्स पर बनी अपनी वैध यूपीआई आईडी ही भरें।
                      </span>
                    </div>
                  )}

                  {paymentMethod === "card" && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-gray-300 text-xs font-bold uppercase tracking-wider mb-1.5">
                          कार्ड नंबर दर्ज करें *
                        </label>
                        <input
                          id="payment-card-number"
                          type="text"
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => {
                            // format card string
                            const val = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                            setCardNumber(val);
                          }}
                          placeholder="0000 0000 0000 0000"
                          className="w-full bg-legal-dark border border-gold-950 focus:border-gold-500 rounded p-3 text-white text-sm outline-none transition font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-300 text-xs font-bold uppercase tracking-wider mb-1.5">
                            समाप्ति तिथि (MM/YY) *
                          </label>
                          <input
                            id="payment-card-expiry"
                            type="text"
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="12/28"
                            className="w-full bg-legal-dark border border-gold-950 focus:border-gold-500 rounded p-3 text-white text-sm outline-none transition font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-300 text-xs font-bold uppercase tracking-wider mb-1.5">
                            CVV नंबर (3 अंक) *
                          </label>
                          <input
                            id="payment-card-cvv"
                            type="password"
                            maxLength={3}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                            placeholder="***"
                            className="w-full bg-legal-dark border border-gold-950 focus:border-gold-500 rounded p-3 text-white text-sm outline-none transition font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "netbanking" && (
                    <div className="space-y-3">
                      <label className="block text-gray-300 text-xs font-bold uppercase tracking-wider">
                        बैंक का चयन करें *
                      </label>
                      <select
                        id="payment-bank-select"
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        className="w-full bg-legal-dark border border-gold-950 focus:border-gold-500 rounded p-3 text-white text-sm outline-none transition cursor-pointer"
                      >
                        <option value="SBI">भारतीय स्टेट बैंक (SBI)</option>
                        <option value="HDFC">HDFC बैंक</option>
                        <option value="ICICI">ICICI बैंक</option>
                        <option value="PNB">पंजाब नेशनल बैंक (PNB)</option>
                        <option value="BOB">बैंक ऑफ बड़ौदा (BOB)</option>
                        <option value="AXIS">एक्सिस बैंक</option>
                      </select>
                    </div>
                  )}
                </div>

                {isSubmitting ? (
                  <div className="text-center p-6 space-y-4">
                    <div className="inline-block w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
                    <p className="text-gold-300 text-sm font-semibold animate-pulse">{paymentProcessText}</p>
                    <p className="text-gray-500 text-xs">सुरक्षित भुगतान ढांचा। कृपया इस ब्राउज़र विंडो को बंद न करें।</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <button
                      type="button"
                      id="confirm-pay-submit-btn"
                      onClick={processSimulatedPayment}
                      className="w-full py-4 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-legal-dark rounded font-bold text-base hover:from-gold-500 hover:to-gold-400 shadow-xl cursor-pointer"
                    >
                      सुरक्षित भुगतान करें: ₹500
                    </button>
                    <button
                      type="button"
                      id="payment-return-back-btn"
                      onClick={() => setActiveStep("fill_form")}
                      className="w-full py-2.5 bg-transparent text-gray-500 text-sm font-semibold hover:text-gray-400 flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" /> वापस जाकर फ़ॉर्म बदलें
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {activeStep === "success" && confirmedBookingData && (
              <motion.div
                key="step3-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-400 flex items-center justify-center mx-auto text-gold-400 mb-4 animate-bounce">
                  <CheckCircle className="w-10 h-10" />
                </div>

                <div>
                  <h3 className="font-serif text-2xl md:text-3xl text-gold-300 font-bold tracking-tight">
                    अपॉइंटमेंट सफलतापूर्वक बुक हो गई है!
                  </h3>
                  <p className="text-gray-400 text-sm mt-1 max-w-lg mx-auto">
                    मुकदमों की सुरक्षा और मार्गदर्शन के लिए अधिवक्ता रघुवीर सिंह आपके आभारी हैं। आपका अग्रिम भुगतान ₹500 सफल रहा।
                  </p>
                </div>

                {/* Printable Invoice Block */}
                <div id="booking-invoice-card" className="bg-legal-gray border-2 border-dashed border-gold-900 rounded p-6 max-w-xl mx-auto text-left space-y-4 font-mono text-xs md:text-sm shadow-xl">
                  {/* Decorative Invoice Header */}
                  <div className="border-b border-gold-950/60 pb-3 flex justify-between items-center text-[11px] text-gray-500 font-sans">
                    <div>
                      <h4 className="text-white font-serif font-bold text-sm tracking-wide">अधिवक्ता रघुवीर सिंह कार्यालय</h4>
                      <p>उच्च न्यायालय, उत्तर प्रदेश</p>
                    </div>
                    <div className="text-right">
                      <p>रसीद न: #REC-{createdBookingId?.slice(-6).toUpperCase()}</p>
                      <p>तारीख: {new Date(confirmedBookingData.createdAt).toLocaleDateString('hi-IN')}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 border-b border-gold-950/40 pb-3">
                    <div>
                      <span className="text-gray-500 font-sans">क्लाइंट का नाम:</span>
                      <p className="text-white font-medium">{confirmedBookingData.fullName}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 font-sans">मोबाइल नंबर:</span>
                      <p className="text-white font-medium">{confirmedBookingData.mobile}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 font-sans">ईमेल आईडी:</span>
                      <p className="text-white font-medium">{confirmedBookingData.email}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 font-sans">शहर / स्थान:</span>
                      <p className="text-white font-medium">{confirmedBookingData.city}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 font-sans">कानूनी मामला:</span>
                      <p className="text-gold-300 font-medium font-sans">{confirmedBookingData.caseType}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 font-sans">पसंदीदा स्लॉट:</span>
                      <p className="text-white font-medium">{confirmedBookingData.date} ({confirmedBookingData.timeSlot})</p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <span className="text-gray-500 font-sans block mb-1">समस्या का संक्षिप्त विवरण:</span>
                    <p className="text-gray-300 whitespace-pre-wrap leading-relaxed font-sans text-xs bg-legal-dark p-2.5 rounded border border-gold-950">
                      {confirmedBookingData.description}
                    </p>
                  </div>

                  <div className="border-t border-gold-950/60 pt-3 flex justify-between items-center font-bold">
                    <span className="text-white font-sans">दस्तावेज़ स्थिति:</span>
                    <span className="px-2.5 py-0.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-[10px] rounded uppercase tracking-wider font-sans">समीक्षाधीन (Pending Approved)</span>
                  </div>

                  <div className="flex justify-between items-center py-2 bg-gold-950/10 border-y border-gold-950 px-2 text-white">
                    <span className="font-sans">जमा किया गया शुल्क:</span>
                    <span className="font-mono text-gold-300 text-sm">₹500.00 (सफल)</span>
                  </div>

                  {/* Trust footer */}
                  <div className="pt-2 text-center text-[10px] text-gray-500 font-sans italic flex flex-col items-center">
                    <span>* पुष्टिकरण ईमेल क्लाइंट ({confirmedBookingData.email}) एवं अधिवक्ता के व्यक्तिगत मेल पर भेज दिया गया है।</span>
                    <span className="mt-1">कृपया इस रसीद का स्क्रीनशॉट रख लें या प्रिंट दबाएं।</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                  <button
                    type="button"
                    id="print-invoice-btn"
                    onClick={printInvoice}
                    className="w-full sm:w-auto px-6 py-2.5 bg-legal-gray border border-gold-500/35 text-gold-300 font-semibold rounded hover:bg-legal-gray/50 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Printer className="w-4 h-4" /> रसीद प्रिंट करें
                  </button>
                  <button
                    type="button"
                    id="book-new-appt-reset-btn"
                    onClick={() => {
                      setFormData({
                        fullName: '',
                        mobile: '',
                        email: '',
                        city: '',
                        caseType: '',
                        description: '',
                        date: '',
                        timeSlot: ''
                      });
                      setActiveStep("fill_form");
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 text-legal-dark font-bold rounded cursor-pointer hover:from-gold-500 hover:to-gold-400"
                  >
                    नया अपॉइंटमेंट बुक करें
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
