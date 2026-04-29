"use client";
import React, { useState, useEffect } from "react";
import { Tv, MessageCircle, Shield, Zap, Globe, Check } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/212663254137?text=Hallo! Ich möchte gerne einen IPTV Test anfordern.";

// --- NAVBAR ---
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass shadow-2xl" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
              <Tv className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight">Bester<span className="text-red-500">IPTV</span> Shop</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Funktionen</a>
            <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Preise</a>
            <a href="#faq" className="text-sm text-gray-400 hover:text-white transition-colors">FAQ</a>
            <a href={WHATSAPP_URL} target="_blank" className="bg-green-600 hover:bg-green-500 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105">WhatsApp Support</a>
          </div>
        </div>
      </div>
    </nav>
  );
}

// --- HERO ---
export function HeroSection({ h1 }: { h1: string }) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl aspect-square bg-red-600/10 blur-[120px] rounded-full -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-float">
          <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
          <span className="text-xs font-bold uppercase tracking-widest text-green-400">80.000+ Sender Online</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tight max-w-4xl mx-auto">
          {h1}
        </h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Erleben Sie die Zukunft des Fernsehens. Kristallklares 4K, kein Puffer und 24/7 Premium Support.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href={WHATSAPP_URL} target="_blank" className="w-full sm:w-auto bg-red-600 hover:bg-red-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all hover:scale-105 shadow-2xl shadow-red-600/20">JETZT TESTEN</a>
          <a href="#pricing" className="w-full sm:w-auto glass hover:bg-white/5 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all">Preise ansehen</a>
        </div>
      </div>
    </section>
  );
}

// --- GALLERY ---
export function EntertainmentGallery() {
  const categories = [
    { name: "Live Sport & Fußball", image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=1200&auto=format&fit=crop" },
    { name: "Kino & Blockbuster", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop" },
    { name: "Serien & Netflix-Originale", image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1200&auto=format&fit=crop" },
  ];

  return (
    <section id="entertainment" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <div key={i} className="group relative h-96 rounded-3xl overflow-hidden glass cursor-pointer">
              <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-2xl font-bold text-white mb-2">{cat.name}</h3>
                <div className="w-12 h-1 bg-red-600 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- FEATURES ---
export function FeaturesSection() {
  const features = [
    { title: "4K/UHD Qualität", icon: Tv, desc: "Alle Sender und VODs in bester Auflösung ohne Kompromisse." },
    { title: "Anti-Freeze 10.0", icon: Zap, desc: "Kein Ruckeln oder Puffer dank unserer High-End Server." },
    { title: "Sofortige Aktivierung", icon: Shield, desc: "Ihr Zugang ist in weniger als 15 Minuten einsatzbereit." },
    { title: "Multi-Geräte Support", icon: Globe, desc: "Smart TV, Firestick, Android, iOS und vieles mehr." },
  ];

  return (
    <section id="features" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          {features.map((f, i) => (
            <div key={i} className="group text-center">
              <div className="w-16 h-16 rounded-3xl bg-red-600/10 flex items-center justify-center mx-auto mb-8 transition-all duration-500 group-hover:bg-red-600 group-hover:scale-110">
                <f.icon className="w-8 h-8 text-red-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- PRICING ---
export function PricingSection() {
  const plans = [
    { name: "3 MONATE", price: "30", period: "Einmalig", popular: false },
    { name: "12 MONATE", price: "70", period: "Bestseller", popular: true },
    { name: "24 MONATE", price: "120", period: "Bester Wert", popular: false },
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-black text-center mb-16 uppercase">Wählen Sie Ihren Plan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div key={i} className={`relative p-10 rounded-[40px] glass transition-all duration-500 hover:scale-105 ${plan.popular ? "border-red-600 shadow-2xl shadow-red-600/10" : ""}`}>
              {plan.popular && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-1.5 rounded-full text-xs font-black uppercase tracking-tighter">Bestseller</span>}
              <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-black">{plan.price}€</span>
                <span className="text-gray-500">/ {plan.period}</span>
              </div>
              <ul className="space-y-4 mb-10">
                {[ "80.000+ Kanäle", "4K/UHD Qualität", "Alle Sport-Events", "24/7 Support" ].map((item, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-gray-400">
                    <Check className="w-5 h-5 text-green-500" /> {item}
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP_URL} target="_blank" className={`block text-center py-5 rounded-2xl font-black transition-all ${plan.popular ? "bg-red-600 text-white hover:bg-red-500" : "glass hover:bg-white/5"}`}>JETZT KAUFEN</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- FAQ ---
export function FAQSection() {
  const faqs = [
    { q: "Was erhalte ich nach der Bestellung?", a: "Sie erhalten einen M3U-Link und EPG-Daten für alle IPTV-Apps sowie eine einfache Schritt-für-Schritt-Anleitung." },
    { q: "Auf welchen Geräten funktioniert es?", a: "Unser Service funktioniert auf Smart TVs, Firestick, Android Boxen, MAG, PC, Smartphones und Tablets." },
    { q: "Bieten Sie eine Rückerstattung an?", a: "Ja, wir bieten eine 7-tägige Geld-zurück-Garantie, falls Sie mit dem Service nicht zufrieden sein sollten." },
  ];

  return (
    <section id="faq" className="py-24 bg-white/[0.01]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-black text-center mb-16 uppercase tracking-tighter">Häufig gestellte Fragen</h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="p-8 rounded-[30px] glass group">
              <h3 className="text-xl font-bold mb-4 flex items-center justify-between cursor-pointer">
                {faq.q}
              </h3>
              <p className="text-gray-500 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- FOOTER ---
export function Footer() {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <h2 className="text-2xl font-black mb-6 uppercase tracking-tighter">Bester<span className="text-red-500">IPTV</span> Shop</h2>
            <p className="text-gray-500 max-w-sm leading-relaxed mb-8">Premium IPTV Streaming Service mit höchster Verfügbarkeit und bester Qualität in ganz Deutschland.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Links</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Funktionen</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Preise</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Rechtliches</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="/agb" className="hover:text-white transition-colors">AGB</a></li>
              <li><a href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</a></li>
              <li><a href="/dmca" className="hover:text-white transition-colors">DMCA</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-white/5 text-center text-xs text-gray-600 uppercase tracking-[4px]">
          &copy; {new Date().getFullYear()} BesterIPTV Shop. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
