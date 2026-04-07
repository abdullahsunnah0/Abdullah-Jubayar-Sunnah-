/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Linkedin, 
  Github, 
  ExternalLink, 
  BookOpen, 
  Briefcase, 
  Award, 
  Code, 
  MessageSquare, 
  ChevronRight,
  Download,
  CheckCircle2,
  Globe,
  Smartphone,
  Cpu,
  Calculator,
  User,
  HeartPulse
} from "lucide-react";
import React, { useState, useEffect } from "react";

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode; icon: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="flex items-center gap-3 mb-12"
  >
    <div className="p-3 bg-blue-500/20 rounded-xl">
      <Icon className="w-6 h-6 text-blue-400" />
    </div>
    <h2 className="text-3xl font-bold tracking-tight text-white">{children}</h2>
    <div className="h-px flex-1 bg-slate-800 ml-4 hidden sm:block" />
  </motion.div>
);

interface CardProps {
  children: React.ReactNode;
  className?: string;
  key?: React.Key;
}

const Card = ({ children, className = "" }: CardProps) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`bg-slate-900/40 backdrop-blur-sm rounded-2xl border border-slate-800 shadow-lg hover:shadow-blue-900/20 transition-all duration-300 p-6 ${className}`}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState("all");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const contactInfo = {
    email: "abdullahsunnah0@gmail.com",
    phone: "+8801728-143290",
    address: "748/1, Beside water pump, Uttar Kafrul, Dhaka 1206",
    facebook: "https://www.facebook.com/abdullah.jubayar.77",
    page: "https://www.facebook.com/profile.php?id=61586445358442"
  };

  const experiences = [
    {
      title: "Head of Admin & Junior Accountant",
      company: "Al-Aqsa Academy",
      period: "Jan 2022 – Oct 2025",
      description: "Managed institutional financial transactions, payroll, and expense tracking. Overseeing daily operations and ensuring policy compliance.",
      tags: ["Accounting", "Administration", "Management"]
    },
    {
      title: "Hifz-ul-Quran Mashq Instructor",
      company: "Al-Aqsa Academy",
      period: "Jan 2022 – Oct 2025",
      description: "Conducted Quranic memorization practice sessions, focusing on Tajweed and accurate pronunciation.",
      tags: ["Education", "Religious Leadership"]
    },
    {
      title: "Arabic Teacher",
      company: "Al-Aqsa Academy",
      period: "Jan 2022 – Oct 2025",
      description: "Developed and delivered comprehensive Arabic language lessons, focusing on grammar and linguistics.",
      tags: ["Teaching", "Arabic Language"]
    },
    {
      title: "Imam & Khatib",
      company: "Al-Aqsa Mosque Complex",
      period: "Jan 2022 – Oct 2025",
      description: "Led daily prayers and delivered weekly sermons on social and spiritual topics.",
      tags: ["Leadership", "Community"]
    }
  ];

  const education = [
    {
      degree: "Dawra-e-Hadith (Takmil - Master's Equivalent)",
      institution: "Jamia lslamia Darul Ulum Madania, Jatrabari, Dhaka",
      year: "2022",
      grade: "A Grade"
    },
    {
      degree: "Fadil Tafsir",
      institution: "Rajapur Kamil madrasa",
      year: "Ongoing",
      grade: "In Progress"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Rajapur Kamil madrasa",
      year: "2021",
      grade: "GPA 3.64"
    }
  ];

  const skillCategories = [
    {
      name: "Accounting",
      icon: Calculator,
      skills: ["TallyPrime", "Ledger Management", "Financial Reporting", "Voucher Management"]
    },
    {
      name: "Tech & AI",
      icon: Cpu,
      skills: ["Generative AI", "ChatGPT", "Google AI Studio", "NotebookLM"]
    },
    {
      name: "Data & Office",
      icon: Code,
      skills: ["Advanced Excel", "XLOOKUP/VLOOKUP", "Pivot Tables", "Google Sheets"]
    },
    {
      name: "Digital & Fintech",
      icon: Smartphone,
      skills: ["bKash/Nagad", "MFS Management", "Tech Troubleshooting", "Social Media"]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-300 selection:bg-blue-500/30 selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4 shadow-lg" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent"
          >
            AJ.
          </motion.div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            {["About", "Experience", "Skills", "Education", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-blue-400 transition-colors">
                {item}
              </a>
            ))}
            <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20">
              Hire Me
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900/10 -skew-x-12 translate-x-1/4 -z-10" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-sm font-semibold mb-6 border border-blue-500/20">
                Junior Accountant & Administrator
              </span>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                Abdullah <span className="text-blue-500">Jubayar</span>
              </h1>
              <p className="text-xl text-slate-400 mb-8 leading-relaxed max-w-xl">
                Detail-oriented professional with a diverse background in administration, education, and accounting. Specialized in Small Business Management and Generative AI.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#contact"
                  className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/40 flex items-center gap-2"
                >
                  Get in Touch <ChevronRight className="w-5 h-5" />
                </a>
                <a 
                  href={contactInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-slate-900 text-white border border-slate-800 rounded-2xl font-bold hover:border-blue-500 hover:text-blue-400 transition-all flex items-center gap-2"
                >
                  View Profile
                </a>
              </div>
              
              <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-950 bg-slate-800 overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-500">
                  <span className="font-bold text-slate-300">3+ Years</span> of professional experience
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-slate-900">
                <img 
                  src="https://raw.githubusercontent.com/Abdullah-Jubayar/Portfolio/main/Abdullah%20Jubayar.png" 
                  alt="Abdullah Jubayar" 
                  className="w-full aspect-[4/5] object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://picsum.photos/seed/professional/800/1000";
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-600/20 rounded-3xl -z-10 animate-pulse" />
              <div className="absolute -top-6 -right-6 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle icon={User}>Career Objective</SectionTitle>
          <div className="max-w-4xl">
            <p className="text-2xl text-slate-300 leading-relaxed italic border-l-4 border-blue-500 pl-8">
              "Detail-oriented professional with a diverse background in administration and education, seeking a Junior Accountant position to leverage specialized training in Small Business Management and proficiency in accounting systems. Highly skilled in TallyPrime, MS Excel, and Generative AI tools."
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle icon={Briefcase}>Professional Experience</SectionTitle>
          <div className="grid md:grid-cols-2 gap-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold rounded-full uppercase tracking-wider border border-blue-500/20">
                    {exp.period}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                <p className="text-blue-400 font-medium mb-4">{exp.company}</p>
                <p className="text-slate-400 mb-6 flex-grow">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium px-2 py-1 bg-slate-800 text-slate-400 rounded-md border border-slate-700">
                      #{tag}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-slate-950 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-12"
          >
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <Code className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Technical & Core Skills</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((cat, index) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 hover:bg-slate-900/60 transition-all group backdrop-blur-sm"
              >
                <cat.icon className="w-10 h-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-4 text-white">{cat.name}</h3>
                <ul className="space-y-3">
                  {cat.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-slate-400 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-blue-600/10 to-indigo-600/10 border border-blue-500/20 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="p-4 bg-blue-500/20 rounded-2xl">
                <HeartPulse className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-white">Health & Safety (Specialized Skill)</h4>
                <p className="text-slate-400">Proficient in providing basic first aid and emergency medical assistance. Knowledgeable in rural medical practices and community healthcare management.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle icon={BookOpen}>Education & Training</SectionTitle>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row md:items-center justify-between p-8 bg-slate-900/40 rounded-3xl border border-slate-800 shadow-sm hover:shadow-md transition-all backdrop-blur-sm"
              >
                <div>
                  <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                  <p className="text-blue-400 font-medium">{edu.institution}</p>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <span className="text-lg font-bold text-white">{edu.grade}</span>
                  <p className="text-slate-500 text-sm">{edu.year}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-blue-500/5 rounded-2xl border border-blue-500/10">
              <Award className="w-8 h-8 text-blue-400 mb-4" />
              <h4 className="font-bold mb-2 text-white">Small Business Management</h4>
              <p className="text-sm text-slate-400">As-Sunnah Skill Development Institute (3 Months)</p>
            </div>
            <div className="p-6 bg-indigo-500/5 rounded-2xl border border-indigo-500/10">
              <Award className="w-8 h-8 text-indigo-400 mb-4" />
              <h4 className="font-bold mb-2 text-white">Basic Training Course</h4>
              <p className="text-sm text-slate-400">Imam Training Academy, Islamic Foundation Bangladesh</p>
            </div>
            <div className="p-6 bg-purple-500/5 rounded-2xl border border-purple-500/10">
              <Award className="w-8 h-8 text-purple-400 mb-4" />
              <h4 className="font-bold mb-2 text-white">Spoken English Course</h4>
              <p className="text-sm text-slate-400">Al-Falah Academy, Dhaka (Residential Foundation)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle icon={MessageSquare}>Let's Connect</SectionTitle>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-white">Ready to discuss your next project?</h3>
              <p className="text-lg text-slate-400">
                I'm always open to new opportunities and collaborations. Feel free to reach out through any of these channels.
              </p>
              
              <div className="space-y-4">
                <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-4 p-4 bg-slate-900/40 rounded-2xl border border-slate-800 hover:border-blue-500 transition-all group">
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase">Email Me</p>
                    <p className="font-bold text-white">{contactInfo.email}</p>
                  </div>
                </a>
                <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-4 p-4 bg-slate-900/40 rounded-2xl border border-slate-800 hover:border-blue-500 transition-all group">
                  <div className="p-3 bg-green-500/10 text-green-400 rounded-xl group-hover:bg-green-500 group-hover:text-white transition-all">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase">Call / WhatsApp</p>
                    <p className="font-bold text-white">{contactInfo.phone}</p>
                  </div>
                </a>
                <div className="flex items-center gap-4 p-4 bg-slate-900/40 rounded-2xl border border-slate-800 group">
                  <div className="p-3 bg-red-500/10 text-red-400 rounded-xl">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase">Location</p>
                    <p className="font-bold text-white">{contactInfo.address}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <a href={contactInfo.facebook} target="_blank" rel="noopener noreferrer" className="p-4 bg-blue-600/20 text-blue-400 border border-blue-500/20 rounded-2xl hover:scale-110 transition-all">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href={contactInfo.page} target="_blank" rel="noopener noreferrer" className="p-4 bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 rounded-2xl hover:scale-110 transition-all">
                  <Globe className="w-6 h-6" />
                </a>
              </div>
            </div>

            <Card className="p-10 bg-slate-900/60">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Subject</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" placeholder="Project Inquiry" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none" placeholder="How can I help you?"></textarea>
                </div>
                <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/40">
                  Send Message
                </button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-500 font-medium">
            © {new Date().getFullYear()} Abdullah Jubayar. All rights reserved.
          </p>
          <div className="mt-4 flex justify-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-blue-400">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
