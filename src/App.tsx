import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

/* ───────────────────────── Navbar ───────────────────────── */
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/90 backdrop-blur-md border-b border-green-900/40">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="text-2xl md:text-3xl font-serif font-bold tracking-wide text-cream-100">
          Makhana
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <Link to="/know-makhana" className="text-cream-300 hover:text-gold-400 transition-colors duration-300">Know Makhana</Link>
          <Link to="/growers" className="text-cream-300 hover:text-gold-400 transition-colors duration-300">Growers</Link>
          <Link to="/health" className="text-cream-300 hover:text-gold-400 transition-colors duration-300">Health</Link>
          <Link to="/food" className="text-cream-300 hover:text-gold-400 transition-colors duration-300">Food Pros</Link>
          <Link to="/articles" className="text-cream-300 hover:text-gold-400 transition-colors duration-300">Articles</Link>
          <Link to="/faqs" className="text-cream-300 hover:text-gold-400 transition-colors duration-300">FAQs</Link>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-block bg-green-600 hover:bg-green-500 text-dark-900 font-semibold px-5 py-2 rounded-full text-sm transition-all duration-300 btn-3d">
            WhatsApp
          </button>

          {/* Hamburger */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-cream-100 transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-cream-100 transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-cream-100 transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-400 border-t border-green-900/30 ${isOpen ? "max-h-[500px] pb-6" : "max-h-0 border-none"}`}>
        <div className="flex flex-col px-6 pt-4 space-y-4 text-sm font-medium">
          {[
            { to: "/know-makhana", label: "Know Makhana" },
            { to: "/growers", label: "Makhana Growers" },
            { to: "/health", label: "Health Professionals" },
            { to: "/food", label: "Food Professionals" },
            { to: "/articles", label: "Articles & News" },
            { to: "/faqs", label: "Makhana FAQs" },
            { to: "/contact", label: "Connect with Us" },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className="text-cream-300 hover:text-gold-400 transition-colors duration-300 py-1"
            >
              {link.label}
            </Link>
          ))}
          <button className="sm:hidden bg-green-600 text-dark-900 font-semibold px-5 py-2.5 rounded-full text-sm w-fit btn-3d">
            WhatsApp Now
          </button>
        </div>
      </div>
    </nav>
  );
};

/* ──────────────────── Scrolling Marquee ─────────────────── */
const Marquee: React.FC = () => {
  const items: string[] = [
    "ANTI-OXIDANTS",
    "GLUTEN FREE",
    "NON GMO",
    "HIGH PROTEIN",
    "LOW CALORIE",
    "AYURVEDIC APPROVED",
    "NO PRESERVATIVES",
    "CALCIUM RICH",
  ];

  return (
    <div className="bg-green-800 py-3 overflow-hidden border-y border-green-700/50">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-6 text-xs sm:text-sm font-bold tracking-[0.2em] text-cream-100 uppercase">
            {item}
            <span className="ml-6 text-gold-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

/* ───────────────────────── Hero ─────────────────────────── */
const Hero: React.FC = () => (
  <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
    {/* Background image with Ken Burns animation */}
    <div
      className="absolute inset-0 hero-kenburns"
      style={{
        backgroundImage: `url("/hero section.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
    {/* Dark gradient overlay for text readability */}
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(180deg, rgba(10,15,10,0.75) 0%, rgba(10,15,10,0.5) 40%, rgba(10,15,10,0.7) 70%, rgba(10,15,10,0.92) 100%), radial-gradient(ellipse at 30% 20%, rgba(22,101,52,0.25) 0%, transparent 50%)",
      }}
    />

    {/* Decorative circles */}
    <div className="absolute top-20 right-10 w-72 h-72 bg-green-600/5 rounded-full blur-3xl pulse-glow" />
    <div className="absolute bottom-20 left-10 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pulse-glow" />

    <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto fade-in-up">
      <p className="text-gold-400 text-sm sm:text-base font-semibold tracking-[0.3em] uppercase mb-6">
        Bihar's Heritage · The World's Snack
      </p>

      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold leading-[1.1] mb-6">
        India's Ancient{" "}
        <span className="text-gradient">Superfood</span>
      </h1>

      <p className="text-cream-300/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
        100% natural, gluten-free, non-GMO makhana — harvested from Bihar's pristine wetlands using traditions passed down through generations.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button className="bg-green-600 hover:bg-green-500 text-dark-900 font-bold px-8 py-4 rounded-full text-base sm:text-lg w-full sm:w-auto transition-all duration-300 btn-3d tracking-wide">
          Explore Makhana
        </button>
        <button className="border-2 border-cream-300/30 hover:border-gold-400 text-cream-100 font-semibold px-8 py-4 rounded-full text-base sm:text-lg w-full sm:w-auto transition-all duration-300 hover:bg-cream-100/5">
          Our Story
        </button>
      </div>
    </div>
  </section>
);

/* ─────────────────── What Is Makhana ────────────────────── */
const WhatIsMakhana: React.FC = () => (
  <section className="py-16 sm:py-24 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
      {/* Lotus image replacing placeholder */}
      <div className="relative rounded-3xl overflow-hidden glow-border img-zoom h-64 sm:h-80 md:h-96">
        <img
          src="/lotus.png"
          alt="Lotus flower — the origin of Makhana"
          className="w-full h-full object-cover"
        />
        {/* Subtle gradient overlay at bottom */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(0deg, rgba(10,15,10,0.4) 0%, transparent 40%)",
          }}
        />
      </div>
      <div>
        <p className="text-gold-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">The Origin</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-5 leading-tight">
          What Is <span className="text-gradient">Makhana</span>?
        </h2>
        <p className="text-cream-300/70 text-sm sm:text-base leading-relaxed mb-8">
          Makhana is the seed of the Euryale ferox water lily, harvested from the pristine wetlands of Bihar. Used in Ayurvedic medicine and traditional diets for over two millennia, this ancient superfood is now captivating health-conscious consumers worldwide.
        </p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: "90%", label: "From Bihar" },
            { value: "2000+", label: "Years Old" },
            { value: "GI", label: "Certified" },
          ].map((stat) => (
            <div key={stat.label} className="bg-dark-700 p-4 rounded-2xl text-center glow-border transition-all duration-300">
              <p className="text-gold-400 text-xl sm:text-2xl font-serif font-bold">{stat.value}</p>
              <p className="text-cream-300/60 text-xs sm:text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ─────────────────────── Benefits ────────────────────────── */
const Benefits: React.FC = () => {
  const benefits: { title: string; icon: string }[] = [
    { title: "Rich in Protein", icon: "💪" },
    { title: "Low Glycaemic Index", icon: "📊" },
    { title: "High Antioxidants", icon: "🛡️" },
    { title: "Calcium Rich", icon: "🦴" },
    { title: "Gut Friendly", icon: "🌿" },
    { title: "Ayurvedic Superfood", icon: "🧘" },
  ];

  return (
    <section
      className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* BG1 background image with dark overlay */}
      <div
        className="absolute inset-0 section-bg"
        style={{ backgroundImage: `url("/BG1.png")` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(10,15,10,0.92) 0%, rgba(10,15,10,0.78) 30%, rgba(10,15,10,0.78) 70%, rgba(10,15,10,0.92) 100%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Closeup accent image */}
        <div className="flex flex-col items-center mb-12 sm:mb-16">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-green-600/40 mb-6 glow-green">
            <img
              src="/closeup.png"
              alt="Makhana close-up"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-gold-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">Why Makhana?</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-center">
            Nature's Most <span className="text-gradient">Complete</span> Snack
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {benefits.map((b) => (
            <div key={b.title} className="bg-dark-800/80 backdrop-blur-sm p-5 sm:p-8 rounded-2xl sm:rounded-3xl glow-border text-center transition-all duration-300 hover:bg-dark-700/80 group cursor-default">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">{b.icon}</div>
              <h3 className="text-cream-100 font-semibold text-sm sm:text-base">{b.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ──────────────────── Makhana Gallery ────────────────────── */
const Gallery: React.FC = () => {
  const gallery: { src: string; alt: string; label: string }[] = [
    { src: "/mkbowl.png", alt: "Makhana in a bowl", label: "Bowl Fresh" },
    { src: "/mkfloor.png", alt: "Makhana on the floor", label: "Sun Dried" },
    { src: "/mkserved.png", alt: "Makhana served", label: "Ready to Serve" },
    { src: "/mkair.png", alt: "Makhana in the air", label: "Light & Airy" },
    { src: "/mkpackage.png", alt: "Makhana package", label: "Farm Packed" },
  ];

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-gold-400 text-sm font-semibold tracking-[0.2em] uppercase text-center mb-3">The Collection</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-center mb-12 sm:mb-16">
          Makhana <span className="text-gradient">Gallery</span>
        </h2>

        {/* Top row — 3 items */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {gallery.slice(0, 3).map((item) => (
            <div key={item.label} className="gallery-card group relative glow-border cursor-default">
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-48 sm:h-56 md:h-64 object-cover"
              />
              {/* Hover label */}
              <div className="absolute inset-0 flex items-end justify-center pb-5 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <span className="text-cream-100 font-semibold text-sm tracking-wider uppercase">{item.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom row — 2 items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {gallery.slice(3).map((item) => (
            <div key={item.label} className="gallery-card group relative glow-border cursor-default">
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-48 sm:h-56 md:h-64 object-cover"
              />
              {/* Hover label */}
              <div className="absolute inset-0 flex items-end justify-center pb-5 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <span className="text-cream-100 font-semibold text-sm tracking-wider uppercase">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── Experts ───────────────────────── */
const Experts: React.FC = () => (
  <section className="py-16 sm:py-24 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <p className="text-gold-400 text-sm font-semibold tracking-[0.2em] uppercase text-center mb-3">Trusted Voices</p>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-center mb-12 sm:mb-16">
        What <span className="text-gradient">Experts</span> Say
      </h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {[
          { name: "Dr. Priya Sharma", role: "Nutritionist", quote: "Makhana is one of the best plant-based snacks for sustained energy without blood sugar spikes." },
          { name: "Dr. Amit Verma", role: "Ayurvedic Physician", quote: "In Ayurveda, makhana is revered as a Sattvic food that nourishes both body and mind." },
          { name: "Sarah Mitchell", role: "Dietitian", quote: "I recommend makhana to clients looking for a low-calorie, nutrient-dense alternative to chips." },
        ].map((expert) => (
          <div key={expert.name} className="bg-dark-800 p-6 sm:p-8 rounded-2xl sm:rounded-3xl glow-border transition-all duration-300 hover:bg-dark-700">
            {/* Avatar with glow ring */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-4 sm:mb-5 bg-dark-600 border-2 border-green-600/40 flex items-center justify-center">
              <span className="text-2xl sm:text-3xl">👤</span>
            </div>
            <h3 className="text-center font-bold text-cream-100 text-base sm:text-lg">{expert.name}</h3>
            <p className="text-center text-gold-400 text-xs sm:text-sm mb-4">{expert.role}</p>
            <p className="text-cream-300/60 text-sm text-center leading-relaxed italic">
              "{expert.quote}"
            </p>
          </div>
        ))}
      </div>

      {/* From the Fields — farmer feature card */}
      <div className="mt-8 sm:mt-12 bg-dark-800 rounded-3xl overflow-hidden glow-border grid md:grid-cols-2 items-center">
        <div className="img-zoom h-56 sm:h-64 md:h-80">
          <img
            src="/farmer.png"
            alt="Makhana farmer from Bihar"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 sm:p-8 md:p-10">
          <p className="text-gold-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">From the Fields</p>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-4 leading-tight">
            Rooted in <span className="text-gradient">Tradition</span>
          </h3>
          <p className="text-cream-300/70 text-sm sm:text-base leading-relaxed">
            Every makhana seed carries the story of Bihar's wetland farmers — families who have perfected the art of harvesting and processing this superfood across generations. Their craft is what makes makhana truly special.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* ────────────────────── Newsletter ──────────────────────── */
const Newsletter: React.FC = () => (
  <section className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
    {/* BG2 background image */}
    <div
      className="absolute inset-0 section-bg"
      style={{ backgroundImage: `url("/BG2.png")` }}
    />
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse at 50% 50%, rgba(22,101,52,0.25) 0%, transparent 60%), linear-gradient(180deg, rgba(10,15,10,0.9) 0%, rgba(17,26,17,0.85) 50%, rgba(10,15,10,0.9) 100%)",
      }}
    />

    <div className="relative z-10 max-w-2xl mx-auto text-center">
      {/* Eat healthy accent */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-gold-400/40 mx-auto mb-6 glow-gold">
        <img
          src="/eat healthy.png"
          alt="Eat healthy"
          className="w-full h-full object-cover"
        />
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 uppercase tracking-wide">
        Stay in the <span className="text-gradient">Loop</span>
      </h2>
      <p className="text-cream-300/60 text-sm sm:text-base mb-8">
        Get the latest on makhana recipes, health tips, and Bihar's superfood story.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
        <input
          type="email"
          placeholder="your@email.com"
          className="flex-1 bg-dark-800/80 backdrop-blur-sm border-2 border-green-800/40 rounded-full px-6 py-4 text-cream-100 placeholder:text-cream-300/30 focus:outline-none focus:border-green-600 transition-colors text-sm sm:text-base"
        />
        <button className="bg-cream-100 hover:bg-gold-300 text-dark-900 font-bold px-8 py-4 rounded-full text-sm sm:text-base transition-all duration-300 uppercase tracking-wider btn-3d whitespace-nowrap">
          Subscribe
        </button>
      </div>
    </div>
  </section>
);

/* ───────────────────────── Footer ────────────────────────── */
const Footer: React.FC = () => (
  <footer className="bg-dark-900 border-t border-green-900/30 px-4 py-12 sm:py-16 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
        <div className="col-span-2 md:col-span-1">
          <h3 className="font-serif text-2xl font-bold text-cream-100 mb-2">Makhana</h3>
          <p className="text-cream-300/50 text-sm leading-relaxed">
            Bihar's ancient superfood,<br />the world's healthiest snack.
          </p>
        </div>
        <div>
          <h4 className="text-gold-400 font-semibold text-sm tracking-wider uppercase mb-4">Explore</h4>
          <div className="space-y-2 text-sm">
            <p className="text-cream-300/50 hover:text-cream-100 cursor-pointer transition-colors">Know Makhana</p>
            <p className="text-cream-300/50 hover:text-cream-100 cursor-pointer transition-colors">For Growers</p>
            <p className="text-cream-300/50 hover:text-cream-100 cursor-pointer transition-colors">Health & Science</p>
            <p className="text-cream-300/50 hover:text-cream-100 cursor-pointer transition-colors">Articles</p>
          </div>
        </div>
        <div>
          <h4 className="text-gold-400 font-semibold text-sm tracking-wider uppercase mb-4">Connect</h4>
          <div className="space-y-2 text-sm">
            <p className="text-cream-300/50 hover:text-cream-100 cursor-pointer transition-colors">info@makhana.com</p>
            <p className="text-cream-300/50 hover:text-cream-100 cursor-pointer transition-colors">WhatsApp</p>
            <p className="text-cream-300/50 hover:text-cream-100 cursor-pointer transition-colors">Instagram</p>
          </div>
        </div>
        <div>
          <h4 className="text-gold-400 font-semibold text-sm tracking-wider uppercase mb-4">Legal</h4>
          <div className="space-y-2 text-sm">
            <p className="text-cream-300/50 hover:text-cream-100 cursor-pointer transition-colors">Privacy Policy</p>
            <p className="text-cream-300/50 hover:text-cream-100 cursor-pointer transition-colors">Terms & Conditions</p>
          </div>
        </div>
      </div>

      <div className="mt-10 sm:mt-12 pt-6 border-t border-green-900/20 text-center">
        <p className="text-cream-300/30 text-xs sm:text-sm">
          © 2025 Makhana.com · Celebrating Bihar's Superfood Heritage
        </p>
      </div>
    </div>
  </footer>
);

/* ────────────────────────── Pages ────────────────────────── */
const Home: React.FC = () => (
  <>
    <Hero />
    <Marquee />
    <WhatIsMakhana />
    <Benefits />
    <Gallery />
    <Experts />
    <Newsletter />
  </>
);

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/know-makhana" element={<div className="pt-24 p-6 sm:p-10 min-h-screen text-cream-100">Know Makhana Page</div>} />
          <Route path="/growers" element={<div className="pt-24 p-6 sm:p-10 min-h-screen text-cream-100">Growers Page</div>} />
          <Route path="/health" element={<div className="pt-24 p-6 sm:p-10 min-h-screen text-cream-100">Health Page</div>} />
          <Route path="/food" element={<div className="pt-24 p-6 sm:p-10 min-h-screen text-cream-100">Food Page</div>} />
          <Route path="/articles" element={<div className="pt-24 p-6 sm:p-10 min-h-screen text-cream-100">Articles Page</div>} />
          <Route path="/faqs" element={<div className="pt-24 p-6 sm:p-10 min-h-screen text-cream-100">FAQ Page</div>} />
          <Route path="/contact" element={<div className="pt-24 p-6 sm:p-10 min-h-screen text-cream-100">Contact Page</div>} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;