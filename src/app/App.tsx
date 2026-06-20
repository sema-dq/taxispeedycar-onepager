import { useState, useEffect, useRef } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  CreditCard,
  Car,
  Package,
  Heart,
  Shield,
  Check,
  Star,
  Banknote,
  Activity,
  ChevronDown,
  Navigation,
  Menu,
  X,
  Award,
  Route,
  Users,
  Wifi,
  Wind,
} from 'lucide-react';
import { motion, useScroll, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import medicalIcon from './488e0feaf04bc22ac81d272b34a539ced5c7888c.png';
import studentIcon from './0b7cfa8b27c4114c0930f0e766fd4a94f94156a4.png';
import airplaneIcon from './cd1838d258a4342a8e791fc28e29abb72f5b95f3.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const buttonHover = {
  scale: 1.04,
  transition: { duration: 0.15, ease: 'easeOut' }
};

const cardHover = {
  y: -6,
  boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
  transition: { duration: 0.2, ease: 'easeOut' }
};

const statsData = [
  { target: 15,   suffix: '+',  label: 'Jahre Erfahrung',      icon: <Award className="w-6 h-6" />,    decimals: 0, isStatic: false },
  { target: 10000, suffix: '+', label: 'Fahrten erfolgreich',  icon: <Route className="w-6 h-6" />,    decimals: 0, isStatic: false },
  { target: 4.9,  suffix: '★', label: 'Kundenbewertung',       icon: <Star  className="w-6 h-6" />,    decimals: 1, isStatic: false },
  { target: 24,   suffix: '/7', label: 'Erreichbar',            icon: <Clock className="w-6 h-6" />,    decimals: 0, isStatic: true  },
];

const serviceGroups = [
  {
    category: 'Medizinische Fahrten',
    description: 'Zuverlässig, pünktlich und mit besonderer Sorgfalt',
    items: [
      {
        icon: <img src={medicalIcon} alt="" className="w-12 h-12 object-contain" />,
        title: 'Krankenfahrten',
        description: 'Zuverlässige Fahrten zu Arztbesuchen, Therapien und Klinikaufenthalten – pünktlich und komfortabel.',
        badge: 'Beliebt',
      },
      {
        icon: <Activity className="w-12 h-12 text-[#FFC107]" aria-hidden="true" />,
        title: 'Dialysefahrten',
        description: 'Regelmäßige Fahrten zur Dialyse – verlässlich, termingerecht und mit besonderer Sorgfalt.',
      },
      {
        icon: <Heart className="w-12 h-12 text-[#FFC107]" aria-hidden="true" />,
        title: 'Chemo- & Bestrahlung',
        description: 'Einfühlsame Begleitung zu wichtigen medizinischen Behandlungen mit maximaler Vorsicht.',
      },
    ],
  },
  {
    category: 'Transport & Transfer',
    description: 'Für jeden Weg – privat, beruflich und für die Schule',
    items: [
      {
        icon: <img src={studentIcon} alt="" className="w-12 h-12 object-contain" />,
        title: 'Schülerfahrten',
        description: 'Sichere und zuverlässige Beförderung von Schülern zur Schule und zurück nach Hause.',
      },
      {
        icon: <img src={airplaneIcon} alt="" className="w-12 h-12 object-contain" />,
        title: 'Flughafentransfer',
        description: 'Komfortable Fahrten zu allen großen Flughäfen – Basel, Zürich, Frankfurt und mehr.',
        badge: 'Neu',
      },
      {
        icon: <Package className="w-12 h-12 text-[#FFC107]" aria-hidden="true" />,
        title: 'Kurierfahrten',
        description: 'Schnelle und sichere Kurier- und Transportfahrten für wichtige Dokumente und Pakete.',
      },
    ],
  },
];

const navLinks = [
  { href: '#leistungen', label: 'Leistungen', id: 'leistungen' },
  { href: '#fahrzeuge', label: 'Fahrzeuge', id: 'fahrzeuge' },
  { href: '#bewertungen', label: 'Bewertungen', id: 'bewertungen' },
  { href: '#kontakt', label: 'Kontakt', id: 'kontakt' },
];

const testimonials = [
  {
    name: 'Maria S.',
    text: 'Absolut zuverlässig! Seit zwei Jahren fahre ich regelmäßig zur Dialyse – der Fahrer ist immer pünktlich und sehr freundlich.',
    stars: 5,
    source: 'Google',
    date: 'März 2025',
  },
  {
    name: 'Klaus M.',
    text: 'Flughafentransfer nach Basel hat super geklappt. Komfortables Fahrzeug, faire Preise – klare Empfehlung!',
    stars: 5,
    source: 'Google',
    date: 'Januar 2025',
  },
  {
    name: 'Petra L.',
    text: 'Meine Mutter wird jeden Mittwoch zur Chemotherapie gebracht. TaxiSpeedyCar ist einfühlsam und verlässlich. Danke!',
    stars: 5,
    source: 'Google',
    date: 'Februar 2025',
  },
];

const avatarPalette = [
  'bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-orange-500',
];
function getAvatarColor(name: string) {
  return avatarPalette[name.charCodeAt(0) % avatarPalette.length];
}
function getInitials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase();
}

function StarRating({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <span
      role="img"
      aria-label={`${count} von ${max} Sternen`}
      className="flex gap-0.5"
    >
      {[...Array(max)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < count ? 'fill-[#FFC107] text-[#FFC107]' : 'text-gray-200 fill-gray-200'}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

const vehicleImages = [
  {
    src: 'https://images.unsplash.com/photo-1745944190163-c500fc005c38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXJjZWRlcyUyMGx1eHVyeSUyMGludGVyaW9yfGVufDF8fHx8MTc2Njc2NTMwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    alt: 'Mercedes E-Klasse – komfortabler Innenraum',
    caption: 'Gepflegter Innenraum',
  },
  {
    src: 'https://images.unsplash.com/photo-1563720223185-11003d516935?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    alt: 'Mercedes E-Klasse – Außenansicht',
    caption: 'Edle Außenansicht',
  },
  {
    src: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    alt: 'Mercedes – Kofferraum und Gepäck',
    caption: 'Großzügiger Kofferraum',
  },
];

const vehicleFeatures = [
  { label: 'Mercedes E-Klasse', sub: 'Komfort der Extraklasse', bold: true },
  { label: 'Klimatisiert & geräumig', sub: 'Optimale Temperatur auf jeder Strecke', bold: false },
  { label: 'Regelmäßig gewartet & desinfiziert', sub: 'Hygiene und Sicherheit garantiert', bold: false },
  { label: 'Ideal für medizinische Fahrten', sub: 'Sanftes Fahren, bequemer Einstieg', bold: false },
];

const vehicleSpecs = [
  { icon: <Users className="w-4 h-4" aria-hidden="true" />, label: 'bis 4 Personen' },
  { icon: <Package className="w-4 h-4" aria-hidden="true" />, label: 'Großer Kofferraum' },
  { icon: <Wind className="w-4 h-4" aria-hidden="true" />, label: 'Klimaanlage' },
  { icon: <Wifi className="w-4 h-4" aria-hidden="true" />, label: 'Gratis WLAN' },
  { icon: <CreditCard className="w-4 h-4" aria-hidden="true" />, label: 'Kartenzahlung' },
  { icon: <Shield className="w-4 h-4" aria-hidden="true" />, label: 'Versichert & geprüft' },
];

function CountUpStat({
  target, suffix, label, icon, decimals = 0, isStatic = false,
}: {
  target: number; suffix: string; label: string;
  icon: React.ReactNode; decimals?: number; isStatic?: boolean;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (isStatic) { setValue(target); return; }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const t0 = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - t0) / duration, 1);
            const ease = 1 - (1 - p) ** 3; // ease-out cubic
            setValue(ease * target);
            if (p < 1) requestAnimationFrame(tick);
            else setValue(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, isStatic]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals).replace('.', ',')
      : Math.floor(value).toLocaleString('de-DE');

  return (
    <div
      ref={ref}
      className="flex flex-col items-center gap-2 px-6 md:border-r md:border-white/10 last:border-0"
    >
      <span className="text-[#FFC107]" aria-hidden="true">{icon}</span>
      <dd className="text-3xl md:text-4xl font-bold text-white tabular-nums">
        {formatted}{suffix}
      </dd>
      <dt className="text-gray-400 text-sm text-center">{label}</dt>
    </div>
  );
}

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    from: '',
    to: '',
    date: '',
    time: '',
    passengers: '1',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [activeVehicleImg, setActiveVehicleImg] = useState(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Taxibuchung: ${formData.from} → ${formData.to}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nTelefon: ${formData.phone}\nE-Mail: ${formData.email}\n\nAbfahrtsort: ${formData.from}\nZielort: ${formData.to}\nDatum: ${formData.date}\nUhrzeit: ${formData.time}\nPersonen: ${formData.passengers}\n\nNachricht:\n${formData.message}`
    );
    window.location.href = `mailto:taxispeedycar@hotmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── HEADER ── */}
      {/* Skip-to-content for keyboard/screen-reader users */}
      <a
        href="#leistungen"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#FFC107] focus:text-black focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold"
      >
        Zum Inhalt springen
      </a>

      <motion.header
        className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-100 z-50"
        animate={{
          paddingTop: isScrolled ? '6px' : '10px',
          paddingBottom: isScrolled ? '6px' : '10px',
          boxShadow: isScrolled ? '0 2px 20px rgba(0,0,0,0.10)' : '0 1px 4px rgba(0,0,0,0.04)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {/* Main bar */}
        <div className="container mx-auto px-4 flex items-center justify-between">
          <motion.a
            href="#top"
            className="flex items-center gap-2"
            animate={{ scale: isScrolled ? 0.9 : 1 }}
            transition={{ duration: 0.2 }}
            aria-label="TaxiSpeedyCar – zur Startseite"
          >
            <div className="w-8 h-8 bg-[#FFC107] rounded-lg flex items-center justify-center">
              <Car className="w-5 h-5 text-black" />
            </div>
            <span className="font-bold text-lg tracking-tight">TaxiSpeedyCar</span>
          </motion.a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium" aria-label="Hauptnavigation">
            {navLinks.map(({ href, label, id }) => (
              <a
                key={id}
                href={href}
                className={`pb-0.5 transition-colors ${
                  activeSection === id
                    ? 'text-black border-b-2 border-[#FFC107]'
                    : 'text-gray-500 hover:text-black border-b-2 border-transparent'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <motion.a
              href="tel:0762164264"
              className="flex items-center gap-2 bg-[#FFC107] text-black px-4 py-2 rounded-lg font-semibold shadow-md text-sm"
              whileHover={buttonHover}
              whileTap={{ scale: 0.97 }}
              aria-label="TaxiSpeedyCar anrufen: 07621 64 2 64"
            >
              <Phone className="w-4 h-4" />
              <span>07621 64 2 64</span>
            </motion.a>

            {/* Hamburger – mobile only */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="md:hidden overflow-hidden bg-white border-t border-gray-100"
              aria-label="Mobile Navigation"
            >
              <div className="container mx-auto px-4 py-2">
                {navLinks.map(({ href, label, id }) => (
                  <a
                    key={id}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between py-3.5 border-b border-gray-50 text-sm font-medium transition-colors ${
                      activeSection === id ? 'text-black' : 'text-gray-600'
                    }`}
                  >
                    {label}
                    {activeSection === id && (
                      <span className="w-2 h-2 rounded-full bg-[#FFC107]" />
                    )}
                  </a>
                ))}
                <div className="flex gap-3 pt-4 pb-2">
                  <a
                    href="tel:0762164264"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#FFC107] text-black py-3 rounded-lg font-bold text-sm"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Anrufen"
                  >
                    <Phone className="w-4 h-4" /> Anrufen
                  </a>
                  <a
                    href="https://wa.me/491725709865"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-lg font-bold text-sm"
                    onClick={() => setMenuOpen(false)}
                    aria-label="WhatsApp schreiben"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── 1. HERO ── */}
      <section
        id="top"
        className="relative min-h-screen flex items-center justify-center pt-16"
        aria-label="Willkommen bei TaxiSpeedyCar Lörrach"
      >
        {/* Background image — eager load, it's the LCP element */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1518614768202-663a3a0ecf59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjB0YXhpJTIwY2FyfGVufDF8fHx8MTc2Njc2NTMwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-white text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>

            {/* Trust badge */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-[#FFC107]/20 border border-[#FFC107]/40 text-[#FFC107] px-4 py-2 rounded-full text-sm font-semibold mb-6"
              aria-hidden="true"
            >
              <Shield className="w-4 h-4" /> Ihr Vertrauenstaxiservice in Lörrach
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold mb-6 max-w-4xl mx-auto leading-[1.1] tracking-tight"
            >
              Taxi in Lörrach –<br />
              <span className="text-[#FFC107]">Rund um die Uhr</span> für Sie da.
            </motion.h1>

            {/* Subtitle — separators hidden from screen readers */}
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl mb-10 text-gray-200 max-w-2xl mx-auto"
            >
              Krankenfahrten
              <span aria-hidden="true"> · </span>
              Dialyse
              <span aria-hidden="true"> · </span>
              Flughafentransfer
              <span aria-hidden="true"> · </span>
              24/7 Service
            </motion.p>

            {/* USP cards */}
            <motion.ul
              variants={fadeInUp}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mb-10 list-none"
              aria-label="Unsere Vorteile"
            >
              {[
                { icon: <Clock className="w-7 h-7 text-[#FFC107] mx-auto mb-2" />, title: '24/7 erreichbar', sub: 'Tag & Nacht für Sie' },
                { icon: <CreditCard className="w-7 h-7 text-[#FFC107] mx-auto mb-2" />, title: 'Flexible Zahlung', sub: 'Bar & bargeldlos' },
                { icon: <Car className="w-7 h-7 text-[#FFC107] mx-auto mb-2" />, title: 'Mercedes-Flotte', sub: 'Komfort & Stil' },
              ].map((usp) => (
                <li
                  key={usp.title}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/15 text-center"
                >
                  {usp.icon}
                  <p className="font-semibold text-sm">{usp.title}</p>
                  <p className="text-xs text-gray-300 mt-1">{usp.sub}</p>
                </li>
              ))}
            </motion.ul>

            {/* CTA buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a
                href="tel:0762164264"
                className="inline-flex items-center justify-center gap-2 bg-[#FFC107] text-black px-8 py-4 rounded-xl text-lg font-bold shadow-xl shadow-yellow-500/30"
                whileHover={buttonHover}
                whileTap={{ scale: 0.97 }}
                aria-label="TaxiSpeedyCar jetzt anrufen: 07621 64 2 64"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                Jetzt anrufen
              </motion.a>

              {/*
                Pulse wrapper handles the infinite scale animation.
                Inner motion.a handles hover/tap independently —
                avoids both fighting over the same `scale` value.
              */}
              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
              >
                <motion.a
                  href="https://wa.me/491725709865"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-xl text-lg font-bold shadow-xl shadow-green-500/30 w-full"
                  whileHover={buttonHover}
                  whileTap={{ scale: 0.97 }}
                  aria-label="TaxiSpeedyCar per WhatsApp kontaktieren"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  WhatsApp schreiben
                </motion.a>
              </motion.div>
            </motion.div>

          </motion.div>
        </div>

        {/* Scroll hint — decorative, hidden from screen readers */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 flex flex-col items-center gap-1 pointer-events-none"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <span className="text-xs tracking-wide uppercase">Mehr entdecken</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </section>

      {/* ── 2. STATS / TRUST BAR ── */}
      <section className="py-14 bg-[#1a1a2e]" aria-label="Unsere Kennzahlen">
        <div className="container mx-auto px-4">
          <motion.dl
            className="flex flex-wrap justify-center md:flex-nowrap md:divide-x md:divide-white/10 max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
          >
            {statsData.map((s) => (
              <motion.div key={s.label} variants={fadeInUp} className="w-1/2 md:w-auto md:flex-1 py-4 md:py-0">
                <CountUpStat {...s} />
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* ── 3. KURZVORSTELLUNG ── */}
      <motion.section
        className="py-16 md:py-20 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeInUp}
      >
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ihr Taxiunternehmen in Lörrach</h2>
          <div className="w-16 h-1 bg-[#FFC107] rounded mx-auto mb-6" />
          <p className="text-lg text-gray-600 leading-relaxed">
            Seit über 15 Jahren stehen wir für pünktlichen, freundlichen und komfortablen
            Fahrdienst in Lörrach und Umgebung. Ob Krankenfahrt, Flughafentransfer oder
            Schülerbeförderung – bei TaxiSpeedyCar sind Sie in den besten Händen.
          </p>
        </div>
      </motion.section>

      {/* ── 4. LEISTUNGEN ── */}
      <section id="leistungen" className="py-16 md:py-24" aria-label="Unsere Leistungen">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Unsere Leistungen</h2>
            <div className="w-16 h-1 bg-[#FFC107] rounded mx-auto mb-4" />
            <p className="text-gray-500 max-w-xl mx-auto">
              Professioneller Service für jeden Bedarf – privat und medizinisch
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto space-y-14">
            {serviceGroups.map((group) => (
              <motion.div
                key={group.category}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={stagger}
              >
                {/* Category header */}
                <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{group.category}</h3>
                    <p className="text-sm text-gray-400">{group.description}</p>
                  </div>
                  <div className="flex-1 h-px bg-gray-100" aria-hidden="true" />
                </motion.div>

                {/* Cards */}
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-5 list-none">
                  {group.items.map((svc) => (
                    <motion.li key={svc.title} variants={fadeInUp}>
                      <motion.article
                        className="relative h-full bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col group
                                   focus-within:ring-2 focus-within:ring-[#FFC107] focus-within:ring-offset-2"
                        whileHover={cardHover}
                        aria-label={svc.title}
                      >
                        {svc.badge && (
                          <span
                            className="absolute top-4 right-4 bg-[#FFC107] text-black text-xs font-bold px-2 py-1 rounded-full"
                            aria-label={`Kategorie: ${svc.badge}`}
                          >
                            {svc.badge}
                          </span>
                        )}

                        <div className="w-14 h-14 flex items-center justify-center mb-4">
                          {svc.icon}
                        </div>

                        <h4 className="text-base font-bold mb-2">{svc.title}</h4>
                        <p className="text-gray-500 text-sm leading-relaxed flex-1">{svc.description}</p>

                        {/* Always-visible CTA — links to contact, keyboard & mobile accessible */}
                        <a
                          href="#kontakt"
                          className="mt-5 inline-flex items-center gap-1.5 text-[#FFC107] text-sm font-semibold
                                     translate-y-1 opacity-60 group-hover:opacity-100 group-hover:translate-y-0
                                     focus:opacity-100 focus:translate-y-0 transition-all duration-200
                                     outline-none"
                          aria-label={`${svc.title} jetzt buchen`}
                        >
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          Jetzt buchen
                        </a>
                      </motion.article>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. BEWERTUNGEN ── */}
      <section id="bewertungen" className="py-16 md:py-24 bg-gray-50" aria-label="Kundenbewertungen">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Was unsere Kunden sagen</h2>
            <div className="w-16 h-1 bg-[#FFC107] rounded mx-auto mb-4" />
            <div className="flex items-center justify-center gap-2">
              <StarRating count={5} />
              <span className="text-gray-600 font-medium">4,9 / 5,0</span>
              <span className="text-gray-400 text-sm">(Google Bewertungen)</span>
            </div>
          </motion.div>

          <motion.ul
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto list-none"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            aria-label="Kundenstimmen"
          >
            {testimonials.map((t) => (
              <motion.li key={t.name} variants={fadeInUp}>
                <motion.blockquote
                  className="relative h-full bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col overflow-hidden"
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  {/* Decorative large quote mark */}
                  <span
                    className="absolute top-3 right-5 text-7xl font-serif text-[#FFC107]/10 leading-none select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    "
                  </span>

                  {/* Stars */}
                  <div className="mb-3">
                    <StarRating count={t.stars} />
                  </div>

                  {/* Quote text */}
                  <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-5">
                    {t.text}
                  </p>

                  {/* Footer: avatar + name + source */}
                  <footer className="flex items-center justify-between gap-3 pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full ${getAvatarColor(t.name)} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                        aria-hidden="true"
                      >
                        {getInitials(t.name)}
                      </div>
                      <div>
                        <cite className="text-sm font-bold not-italic">{t.name}</cite>
                        <p className="text-xs text-gray-400">{t.date}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full border border-gray-100 flex-shrink-0">
                      {t.source}
                    </span>
                  </footer>
                </motion.blockquote>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ── 6. FAHRZEUGE ── */}
      <section id="fahrzeuge" className="py-16 md:py-24" aria-label="Unsere Fahrzeuge">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Moderne & komfortable Fahrzeuge</h2>
            <div className="w-16 h-1 bg-[#FFC107] rounded mx-auto mb-4" />
            <p className="text-gray-500 max-w-xl mx-auto">
              Wir fahren Sie stilvoll ans Ziel – gepflegt, klimatisiert und zuverlässig
            </p>
          </motion.div>

          <motion.div
            className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {/* LEFT — Features + Specs */}
            <motion.div variants={fadeInUp} className="order-2 md:order-1 space-y-6">

              {/* Feature checklist */}
              <ul className="space-y-4 list-none" aria-label="Fahrzeugmerkmale">
                {vehicleFeatures.map((f) => (
                  <li key={f.label} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#FFC107]/15 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-[#FFC107]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className={f.bold ? 'font-bold text-gray-900' : 'font-medium text-gray-800'}>
                        {f.label}
                      </p>
                      <p className="text-sm text-gray-400">{f.sub}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Spec chips */}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                  Ausstattung
                </p>
                <ul className="flex flex-wrap gap-2 list-none" aria-label="Fahrzeugausstattung">
                  {vehicleSpecs.map((s) => (
                    <li
                      key={s.label}
                      className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 text-gray-600 text-xs font-medium px-3 py-1.5 rounded-full"
                    >
                      {s.icon}
                      {s.label}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <motion.a
                href="#kontakt"
                className="inline-flex items-center gap-2 bg-[#FFC107] text-black px-6 py-3 rounded-xl font-bold text-sm shadow-md shadow-yellow-400/20"
                whileHover={buttonHover}
                whileTap={{ scale: 0.97 }}
                aria-label="Fahrt im Mercedes buchen"
              >
                <Car className="w-4 h-4" aria-hidden="true" />
                Fahrt buchen
              </motion.a>
            </motion.div>

            {/* RIGHT — Image gallery */}
            <motion.div variants={fadeInUp} className="order-1 md:order-2 space-y-3">
              <figure className="rounded-2xl overflow-hidden shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeVehicleImg}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  >
                    <ImageWithFallback
                      src={vehicleImages[activeVehicleImg].src}
                      alt={vehicleImages[activeVehicleImg].alt}
                      className="w-full h-72 md:h-80 object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <figcaption className="sr-only">
                  {vehicleImages[activeVehicleImg].caption}
                </figcaption>
              </figure>

              {/* Thumbnail strip */}
              <div
                className="flex gap-2"
                role="tablist"
                aria-label="Fahrzeugbilder auswählen"
              >
                {vehicleImages.map((img, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={activeVehicleImg === i}
                    aria-label={img.caption}
                    onClick={() => setActiveVehicleImg(i)}
                    className={`flex-1 rounded-xl overflow-hidden border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:ring-offset-2 ${
                      activeVehicleImg === i
                        ? 'border-[#FFC107] shadow-md'
                        : 'border-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <ImageWithFallback
                      src={img.src}
                      alt=""
                      className="w-full h-16 object-cover"
                    />
                  </button>
                ))}
              </div>
              <p className="text-center text-xs text-gray-400 tracking-wide">
                {vehicleImages[activeVehicleImg].caption}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 7. ZAHLUNG ── */}
      <section className="py-16 md:py-24 bg-gray-50" aria-label="Zahlungsmöglichkeiten">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Bequem bezahlen</h2>
            <div className="w-16 h-1 bg-[#FFC107] rounded mx-auto mb-4" />
            <p className="text-gray-500 max-w-lg mx-auto">
              Wählen Sie einfach Ihre bevorzugte Zahlungsart – wir akzeptieren alles
            </p>
          </motion.div>

          <motion.div
            className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {/* LEFT — Payment methods */}
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-lg font-bold">Akzeptierte Zahlungsarten</h3>

              <ul className="space-y-4 list-none" aria-label="Zahlungsarten">
                {[
                  {
                    icon: <Banknote className="w-5 h-5 text-[#FFC107]" aria-hidden="true" />,
                    title: 'Bargeld',
                    sub: 'Immer und überall möglich',
                    chips: ['€ Scheine', '€ Münzen'],
                  },
                  {
                    icon: <CreditCard className="w-5 h-5 text-[#FFC107]" aria-hidden="true" />,
                    title: 'Kartenzahlung',
                    sub: 'In jedem Fahrzeug verfügbar',
                    chips: ['EC-Karte', 'VISA', 'Mastercard'],
                  },
                  {
                    icon: <MessageCircle className="w-5 h-5 text-[#FFC107]" aria-hidden="true" />,
                    title: 'Mobile Payment',
                    sub: 'Kontaktlos und schnell',
                    chips: ['Apple Pay', 'Google Pay'],
                  },
                ].map((method) => (
                  <li key={method.title} className="flex items-start gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                    <div className="w-10 h-10 bg-[#FFC107]/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm mb-0.5">{method.title}</p>
                      <p className="text-gray-400 text-xs mb-2">{method.sub}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {method.chips.map((c) => (
                          <span
                            key={c}
                            className="text-xs bg-gray-50 border border-gray-200 text-gray-600 px-2 py-0.5 rounded-md font-medium"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* RIGHT — Price transparency + Booking */}
            <motion.div variants={fadeInUp} className="space-y-5">

              {/* Price transparency box */}
              <div className="bg-[#1a1a2e] text-white rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-5 h-5 text-[#FFC107]" aria-hidden="true" />
                  <h3 className="font-bold">Faire & transparente Preise</h3>
                </div>
                <ul className="space-y-2 list-none" aria-label="Preisversprechen">
                  {[
                    'Abrechnung nach offiziellem Taxitarif',
                    'Keine versteckten Kosten',
                    'Festpreise für Flughafentransfers',
                    'Kostenlose Stornierung bis 1h vorher',
                  ].map((line) => (
                    <li key={line} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-[#FFC107] flex-shrink-0" aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Booking methods */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-3">
                <h3 className="font-bold text-sm text-gray-500 uppercase tracking-widest">So bestellen Sie</h3>
                {[
                  { icon: <Phone className="w-4 h-4" aria-hidden="true" />, label: 'Anruf', href: 'tel:0762164264', value: '07621 64 2 64' },
                  { icon: <MessageCircle className="w-4 h-4" aria-hidden="true" />, label: 'WhatsApp', href: 'https://wa.me/491725709865', value: '+49 172 5709865' },
                  { icon: <Mail className="w-4 h-4" aria-hidden="true" />, label: 'E-Mail', href: 'mailto:taxispeedycar@hotmail.com', value: 'taxispeedycar@hotmail.com' },
                ].map((b) => (
                  <a
                    key={b.label}
                    href={b.href}
                    target={b.href.startsWith('http') ? '_blank' : undefined}
                    rel={b.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3 text-sm hover:text-black transition-colors group"
                    aria-label={`${b.label}: ${b.value}`}
                  >
                    <span className="w-8 h-8 bg-[#FFC107]/10 rounded-lg flex items-center justify-center text-[#FFC107] group-hover:bg-[#FFC107] group-hover:text-black transition-colors">
                      {b.icon}
                    </span>
                    <span className="text-gray-500 group-hover:text-black transition-colors">{b.value}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 8. STANDORT ── */}
      <section className="py-16 md:py-24" aria-label="Unser Standort und Einsatzgebiet">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Unser Standort</h2>
            <div className="w-16 h-1 bg-[#FFC107] rounded mx-auto mb-4" />
            <p className="text-gray-500 max-w-lg mx-auto">
              In Lörrach ansässig – für Sie in der ganzen Region unterwegs
            </p>
          </motion.div>

          <motion.div
            className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {/* Info card */}
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">

              {/* Address block */}
              <div className="p-6 border-b border-gray-50 flex items-start gap-4">
                <div className="w-10 h-10 bg-[#FFC107]/15 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-[#FFC107]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Adresse</h3>
                  <address className="not-italic text-gray-600 text-sm leading-relaxed">
                    TaxiSpeedyCar<br />
                    Tumringerstraße 270<br />
                    79539 Lörrach<br />
                    Deutschland
                  </address>
                  <a
                    href="https://maps.google.com/?q=Tumringerstraße+270,+79539+Lörrach"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#FFC107] text-xs font-semibold mt-2 hover:underline"
                    aria-label="Adresse in Google Maps öffnen"
                  >
                    <Navigation className="w-3 h-3" aria-hidden="true" />
                    In Google Maps öffnen
                  </a>
                </div>
              </div>

              {/* Opening hours */}
              <div className="p-6 border-b border-gray-50 flex items-start gap-4">
                <div className="w-10 h-10 bg-[#FFC107]/15 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5 text-[#FFC107]" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold mb-2">Öffnungszeiten</h3>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Montag – Sonntag</span>
                    <span className="font-semibold">00:00 – 24:00 Uhr</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
                    <span className="text-green-600 text-xs font-semibold">Jetzt geöffnet – 24/7 erreichbar</span>
                  </div>
                </div>
              </div>

              {/* Coverage area */}
              <div className="p-6 border-b border-gray-50 flex items-start gap-4">
                <div className="w-10 h-10 bg-[#FFC107]/15 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Navigation className="w-5 h-5 text-[#FFC107]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">Einsatzgebiet</h3>
                  <ul className="flex flex-wrap gap-1.5 list-none" aria-label="Abgedeckte Orte">
                    {[
                      'Lörrach', 'Weil am Rhein', 'Rheinfelden', 'Schopfheim',
                      'Zell im Wiesental', 'Kandern', 'Grenzach-Wyhlen',
                    ].map((city) => (
                      <li
                        key={city}
                        className="text-xs bg-gray-50 border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full"
                      >
                        {city}
                      </li>
                    ))}
                    <li className="text-xs bg-[#FFC107]/10 border border-[#FFC107]/30 text-gray-700 px-2.5 py-1 rounded-full font-medium">
                      + Fernfahrten auf Anfrage
                    </li>
                  </ul>
                </div>
              </div>

              {/* CTA */}
              <div className="p-6 mt-auto">
                <motion.a
                  href="#kontakt"
                  className="flex items-center justify-center gap-2 bg-[#FFC107] text-black px-6 py-3 rounded-xl font-bold text-sm shadow-md shadow-yellow-400/20 w-full"
                  whileHover={buttonHover}
                  whileTap={{ scale: 0.97 }}
                  aria-label="Fahrt buchen – zum Kontaktformular"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Fahrt jetzt buchen
                </motion.a>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              variants={fadeInUp}
              className="rounded-2xl overflow-hidden shadow-xl"
              style={{ minHeight: '420px' }}
            >
              <iframe
                title="TaxiSpeedyCar – Standort Lörrach"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2695.6!2d7.660!3d47.615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4791b5a1234abcde%3A0x0!2sTumringerstra%C3%9Fe+270%2C+79539+L%C3%B6rrach!5e0!3m2!1sde!2sde!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Google Maps – TaxiSpeedyCar Standort in Lörrach"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 9. KONTAKT / BUCHUNG ── */}
      <section id="kontakt" className="py-16 md:py-24 bg-[#1a1a2e] text-white" aria-label="Kontakt und Fahrtbuchung">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Jetzt Taxi buchen</h2>
            <div className="w-16 h-1 bg-[#FFC107] rounded mx-auto mb-4" />
            <p className="text-gray-400">Schnell, einfach und zuverlässig</p>
          </motion.div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Kontaktmethoden */}
            <motion.div
              className="space-y-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.h3 variants={fadeInUp} className="text-xl font-bold mb-6">Direkter Kontakt</motion.h3>

              {[
                { href: 'tel:0762164264', icon: <Phone className="w-6 h-6 text-black" aria-hidden="true" />, bg: 'bg-[#FFC107]', label: 'Telefon', value: '07621 64 2 64', desc: 'Sofort erreichbar – 24/7' },
                { href: 'https://wa.me/491725709865', icon: <MessageCircle className="w-6 h-6 text-white" aria-hidden="true" />, bg: 'bg-[#25D366]', label: 'WhatsApp', value: '+49 172 5709865', desc: 'Schnelle Antwort garantiert' },
                { href: 'mailto:taxispeedycar@hotmail.com', icon: <Mail className="w-6 h-6 text-white" aria-hidden="true" />, bg: 'bg-white/20', label: 'E-Mail', value: 'taxispeedycar@hotmail.com', desc: 'Für ausführliche Anfragen' },
              ].map((c) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors group"
                  variants={fadeInUp}
                  whileHover={{ x: 4, transition: { duration: 0.15 } }}
                  aria-label={`${c.label}: ${c.value}`}
                >
                  <div className={`w-12 h-12 ${c.bg} rounded-full flex items-center justify-center flex-shrink-0`} aria-hidden="true">
                    {c.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400">{c.label}</p>
                    <p className="text-lg font-semibold">{c.value}</p>
                    <p className="text-xs text-gray-400">{c.desc}</p>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Buchungsformular */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h3 className="text-xl font-bold mb-6">Fahrt anfragen</h3>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    role="alert"
                    aria-live="polite"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mb-4 p-4 bg-green-500/20 border border-green-400/30 rounded-xl text-green-300 text-sm"
                  >
                    ✓ Ihre Anfrage wurde gesendet. Wir melden uns schnellstmöglich!
                  </motion.div>
                )}
              </AnimatePresence>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
                aria-label="Fahrt anfragen"
                noValidate
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="f-name" className="block text-xs text-gray-400 mb-1">Name *</label>
                    <input
                      id="f-name" type="text" required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-white/8 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFC107] text-sm"
                      placeholder="Ihr Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="f-phone" className="block text-xs text-gray-400 mb-1">Telefon *</label>
                    <input
                      id="f-phone" type="tel" required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-white/8 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFC107] text-sm"
                      placeholder="+49..."
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="f-email" className="block text-xs text-gray-400 mb-1">E-Mail</label>
                  <input
                    id="f-email" type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg bg-white/8 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFC107] text-sm"
                    placeholder="Ihre E-Mail (optional)"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="f-from" className="block text-xs text-gray-400 mb-1">Abfahrtsort *</label>
                    <input
                      id="f-from" type="text" required
                      autoComplete="street-address"
                      value={formData.from}
                      onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-white/8 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFC107] text-sm"
                      placeholder="Von wo?"
                    />
                  </div>
                  <div>
                    <label htmlFor="f-to" className="block text-xs text-gray-400 mb-1">Zielort *</label>
                    <input
                      id="f-to" type="text" required
                      autoComplete="off"
                      value={formData.to}
                      onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-white/8 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFC107] text-sm"
                      placeholder="Wohin?"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="f-date" className="block text-xs text-gray-400 mb-1">Datum *</label>
                    <input
                      id="f-date" type="date" required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-white/8 border border-white/15 text-white focus:outline-none focus:ring-2 focus:ring-[#FFC107] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="f-time" className="block text-xs text-gray-400 mb-1">Uhrzeit *</label>
                    <input
                      id="f-time" type="time" required
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-white/8 border border-white/15 text-white focus:outline-none focus:ring-2 focus:ring-[#FFC107] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="f-passengers" className="block text-xs text-gray-400 mb-1">Personen</label>
                    <select
                      id="f-passengers"
                      value={formData.passengers}
                      onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#1a1a2e] border border-white/15 text-white focus:outline-none focus:ring-2 focus:ring-[#FFC107] text-sm"
                    >
                      {['1','2','3','4','5','6+'].map(n => <option key={n} value={n}>{n} {n === '1' ? 'Person' : 'Personen'}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="f-message" className="block text-xs text-gray-400 mb-1">Hinweise (optional)</label>
                  <textarea
                    id="f-message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2.5 rounded-lg bg-white/8 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFC107] resize-none text-sm"
                    placeholder="Besondere Wünsche, Rollstuhl, Gepäck, ..."
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-[#FFC107] text-black px-6 py-4 rounded-xl text-base font-bold shadow-lg shadow-yellow-500/20 hover:bg-[#FFB300] transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Fahrt anfragen – kostenlos & unverbindlich
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 10. FOOTER ── */}
      <footer className="bg-gray-950 text-gray-400" aria-label="Seitenende">

        {/* Main footer grid */}
        <div className="container mx-auto px-4 py-14">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

            {/* Col 1 — Brand */}
            <div className="space-y-4">
              <a href="#top" className="flex items-center gap-2 group" aria-label="TaxiSpeedyCar – zurück zur Startseite">
                <div className="w-9 h-9 bg-[#FFC107] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Car className="w-5 h-5 text-black" aria-hidden="true" />
                </div>
                <span className="text-xl font-bold text-white group-hover:text-[#FFC107] transition-colors">
                  TaxiSpeedyCar
                </span>
              </a>
              <p className="text-sm leading-relaxed">
                Ihr zuverlässiger Taxiservice in Lörrach und Umgebung – rund um die Uhr für Sie da.
              </p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
                <span className="text-green-400 text-xs font-semibold">24/7 geöffnet</span>
              </div>
              <div className="flex gap-3 pt-1">
                <a
                  href="tel:0762164264"
                  className="w-9 h-9 bg-white/5 hover:bg-[#FFC107] hover:text-black rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Anrufen: 07621 64 2 64"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="https://wa.me/491725709865"
                  target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/5 hover:bg-[#25D366] hover:text-white rounded-lg flex items-center justify-center transition-colors"
                  aria-label="WhatsApp: +49 172 5709865"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="mailto:taxispeedycar@hotmail.com"
                  className="w-9 h-9 bg-white/5 hover:bg-white/20 hover:text-white rounded-lg flex items-center justify-center transition-colors"
                  aria-label="E-Mail: taxispeedycar@hotmail.com"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Col 2 — Services nav */}
            <nav aria-label="Leistungen">
              <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Leistungen</h3>
              <ul className="space-y-2.5 list-none text-sm">
                {[
                  'Krankenfahrten',
                  'Dialysefahrten',
                  'Chemo- & Bestrahlung',
                  'Schülerfahrten',
                  'Flughafentransfer',
                  'Kurierfahrten',
                ].map((s) => (
                  <li key={s}>
                    <a
                      href="#leistungen"
                      className="hover:text-white transition-colors flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#FFC107]" aria-hidden="true" />
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Col 3 — Contact */}
            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Kontakt</h3>
              <address className="not-italic space-y-3 text-sm">
                <a href="tel:0762164264" className="flex items-center gap-2 hover:text-white transition-colors" aria-label="Anrufen">
                  <Phone className="w-4 h-4 text-[#FFC107] flex-shrink-0" aria-hidden="true" />
                  07621 64 2 64
                </a>
                <a href="https://wa.me/491725709865" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors" aria-label="WhatsApp">
                  <MessageCircle className="w-4 h-4 text-[#FFC107] flex-shrink-0" aria-hidden="true" />
                  +49 172 5709865
                </a>
                <a href="mailto:taxispeedycar@hotmail.com" className="flex items-center gap-2 hover:text-white transition-colors" aria-label="E-Mail schreiben">
                  <Mail className="w-4 h-4 text-[#FFC107] flex-shrink-0" aria-hidden="true" />
                  taxispeedycar@hotmail.com
                </a>
                <div className="flex items-start gap-2 pt-1">
                  <MapPin className="w-4 h-4 text-[#FFC107] flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Tumringerstraße 270<br />79539 Lörrach</span>
                </div>
              </address>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-4">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <p>© {new Date().getFullYear()} TaxiSpeedyCar Lörrach. Alle Rechte vorbehalten.</p>

              <nav className="flex items-center gap-6" aria-label="Rechtliche Links">
                <a href="mailto:taxispeedycar@hotmail.com?subject=Impressum-Anfrage" className="hover:text-white transition-colors">
                  Impressum
                </a>
                <a href="mailto:taxispeedycar@hotmail.com?subject=Datenschutz-Anfrage" className="hover:text-white transition-colors">
                  Datenschutz
                </a>
                <a
                  href="#top"
                  className="flex items-center gap-1.5 text-[#FFC107] hover:text-yellow-300 transition-colors font-semibold"
                  aria-label="Zurück nach oben"
                >
                  <ChevronDown className="w-3.5 h-3.5 rotate-180" aria-hidden="true" />
                  Nach oben
                </a>
              </nav>
            </div>
          </div>
        </div>
      </footer>

      {/* ── MOBILE STICKY CTA ── */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-2xl p-3 z-40 md:hidden border-t border-gray-100"
        aria-label="Schnellkontakt"
      >
        <div className="flex gap-3">
          <motion.a
            href="tel:0762164264"
            className="flex-1 flex items-center justify-center gap-2 bg-[#FFC107] text-black px-4 py-3 rounded-xl font-bold text-sm shadow-md"
            whileHover={buttonHover}
            whileTap={{ scale: 0.97 }}
            aria-label="TaxiSpeedyCar anrufen: 07621 64 2 64"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Anrufen
          </motion.a>

          {/* Pulse wrapper — keeps animation separate from hover/tap */}
          <motion.div
            className="flex-1"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
          >
            <motion.a
              href="https://wa.me/491725709865"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-xl font-bold text-sm shadow-md"
              whileHover={buttonHover}
              whileTap={{ scale: 0.97 }}
              aria-label="TaxiSpeedyCar per WhatsApp kontaktieren"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </div>

    </div>
  );
}
