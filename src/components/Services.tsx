/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Scale, ShieldAlert, KeyRound, Heart, BookOpen, FileCheck, Landmark, MessagesSquare, HelpCircle } from 'lucide-react';

interface ServicesProps {
  onServiceSelect: (serviceName: string) => void;
}

export default function Services({ onServiceSelect }: ServicesProps) {
  const serviceList = [
    {
      id: "civil",
      icon: Scale,
      title: "सिविल मामले (Civil Lawsuits)",
      desc: "अनुबंध विवाद, धन वसूली, निषेधाज्ञा (Injunction), मुआवजा दावे, और क्षतिपूर्ति आदि के मुकदमों का मजबूत पैरवी और कानूनी समाधान।"
    },
    {
      id: "criminal",
      icon: ShieldAlert,
      title: "आपराधिक मामले (criminal defense)",
      desc: "गंभीर आपराधिक धाराओं में एफआईआर निरस्तीकरण (Quashing), पुलिस विवेचना संरक्षण एवं कानूनी परीक्षणों में सुरक्षा कवच।"
    },
    {
      id: "land",
      icon: Landmark,
      title: "भूमि विवाद (Land Disputes)",
      desc: "जमीन की चकबंदी, सीमा विवाद (Demarcation), नाजायज कब्जे से मुक्ति, और राजस्व प्राधिकरणों में अपीलों का पूर्ण निपटारा।"
    },
    {
      id: "family",
      icon: Heart,
      title: "पारिवारिक विवाद (Family Disputes)",
      desc: "विवाह विच्छेद (Divorce), भरण-पोषण (Alimony), बच्चों की अभिरक्षा (Child Custody) और आपसी समझ द्वारा विवादों का घरेलू मध्यस्थता।"
    },
    {
      id: "property",
      icon: KeyRound,
      title: "संपत्ति विवाद (Property Disputes)",
      desc: "पैतृक संपत्ति विभाजन (Partition Suite), संपत्ति के हक का मुकदमा (Declaration of Title) एवं गैरकानूनी हस्तांतरण पर रोक।"
    },
    {
      id: "will",
      icon: BookOpen,
      title: "उत्तराधिकार एवं वसीयत (Inheritance)",
      desc: "पंजीकृत वसीयत (Will) ड्राफ्टिंग, प्रोबेट प्रमाणपत्र हासिल करना, उत्तराधिकार प्रमाणपत्र (Succession Certificate) का निष्पादन।"
    },
    {
      id: "bail",
      icon: FileCheck,
      title: "जमानत एवं आपराधिक बचाव",
      desc: "नियमित जमानत (Regular Bail), अग्रिम जमानत (Anticipatory Bail) हेतु न्यायालयों में त्वरित तथा अत्यंत कुशल प्रतिनिधित्व।"
    },
    {
      id: "doc_verification",
      icon: FileCheck,
      title: "दस्तावेज़ सत्यापन (Doc Verification)",
      desc: "जमीन की चौहद्दी, रजिस्ट्री पेपर्स की कानूनी शुद्धता जांच (Title Search Report) करके धोखेबाज सौदों से सुरक्षा निश्चित करना।"
    },
    {
      id: "consultation",
      icon: MessagesSquare,
      title: "कानूनी परामर्श (Legal Advice)",
      desc: "जटिल कानूनी मामलों पर रणनीतिक दिशा, विधिक नोटिसों का उत्तर तैयार करना तथा पूर्व-मुकदमेबाजी (Pre-litigation) से परामर्श देना।"
    }
  ];

  return (
    <section id="services" className="py-24 bg-legal-dark relative overflow-hidden">
      {/* Visual background decor */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold-950/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <span className="font-serif text-gold-400 text-sm md:text-md uppercase tracking-widest font-semibold">हमारी विशेषज्ञता</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-bold tracking-tight mt-2">
            अनुभवी सेवाएं एवं कानूनी सुरक्षा
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-legal-gray p-6 rounded-md border border-gold-950/60 hover:border-gold-500/40 relative group transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Visual subtle card pattern */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-tr-md group-hover:from-gold-500/10 transition-colors" />

                <div>
                  {/* Icon circular boundary */}
                  <div className="w-12 h-12 rounded-md bg-gold-950/60 border border-gold-500/35 flex items-center justify-center text-gold-400 mb-5 group-hover:bg-gold-500 group-hover:text-legal-dark transition-all duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="font-serif text-xl text-white font-bold mb-3 group-hover:text-gold-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mb-6 font-sans">
                    {service.desc}
                  </p>
                </div>

                <button
                  id={`service-select-btn-${service.id}`}
                  onClick={() => onServiceSelect(service.title)}
                  className="w-full py-2.5 bg-legal-dark hover:bg-gold-600 hover:text-legal-dark text-gold-300 text-sm font-semibold rounded-md border border-gold-500/15 group-hover:border-gold-500/40 transition-all duration-300 cursor-pointer"
                >
                  परामर्श के लिए चुनें
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Extra notice */}
        <div className="bg-legal-gray/40 border border-gold-500/10 rounded-md p-6 mt-12 text-center max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4 justify-between">
          <div className="flex items-center gap-3 text-left">
            <HelpCircle className="w-10 h-10 text-gold-400 shrink-0" />
            <div>
              <p className="text-white font-semibold">क्या आपके पास कोई विशेष या जटिल मामला है?</p>
              <p className="text-gray-400 text-sm">चिंता न करें, अधिवक्ता रघुवीर सिंह 28 साल की कानून निपुणता के साथ आपकी सहायता के लिए तैयार हैं।</p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-6 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-legal-dark font-bold rounded text-sm transition shrink-0 uppercase tracking-wider"
          >
            हमसे संपर्क करें
          </a>
        </div>
      </div>
    </section>
  );
}
