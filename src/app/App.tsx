import { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  MapPin, 
  Clock, 
  CreditCard, 
  Car, 
  Users, 
  Calendar, 
  Plane, 
  Package, 
  Heart, 
  Shield, 
  Check 
} from 'lucide-react';
import { motion, useScroll } from 'motion/react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
// Local asset imports (place the PNGs in `src/app/` next to this file)
import medicalIcon from './488e0feaf04bc22ac81d272b34a539ced5c7888c.png';
import studentIcon from './0b7cfa8b27c4114c0930f0e766fd4a94f94156a4.png';
import airplaneIcon from './cd1838d258a4342a8e791fc28e29abb72f5b95f3.png';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Vielen Dank für Ihre Anfrage, ${formData.name}! Wir werden uns schnellstmöglich bei Ihnen melden.`);
    setFormData({ name: '', email: '', message: '' });
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  };

  const buttonHover = {
    scale: 1.04,
    transition: { duration: 0.15, ease: 'easeOut' }
  };

  const cardHover = {
    y: -8,
    transition: { duration: 0.2, ease: 'easeOut' }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header with Shrink Animation */}
      <motion.header 
        className="fixed top-0 left-0 right-0 bg-white shadow-md z-50"
        animate={{
          paddingTop: isScrolled ? '8px' : '12px',
          paddingBottom: isScrolled ? '8px' : '12px',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-2"
            animate={{
              scale: isScrolled ? 0.9 : 1,
            }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Car className="w-6 h-6 text-[#FFC107]" />
            <span className="font-semibold text-lg">TaxiSpeedyCar</span>
          </motion.div>
          <motion.a 
            href="tel:07621642264" 
            className="flex items-center gap-2 bg-[#FFC107] text-black px-4 py-2 rounded-lg hover:bg-[#FFB300] transition-colors shadow-md"
            whileHover={buttonHover}
            whileTap={{ scale: 0.98 }}
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">07621 64 2 64</span>
          </motion.a>
        </div>
      </motion.header>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1518614768202-663a3a0ecf59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjB0YXhpJTIwY2FyfGVufDF8fHx8MTc2Njc2NTMwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="TaxiSpeedyCar - Zuverlässiges Taxi in Lörrach"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-white text-center">
          <h1 className="text-4xl md:text-6xl mb-4 max-w-4xl mx-auto">
            TaxiSpeedyCar – Ihr zuverlässiges Taxi in Lörrach
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            24/7 Taxi-Service · Krankenfahrten · Flughafentransfer
          </p>
          
          {/* USPs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <Clock className="w-12 h-12 text-[#FFC107] mx-auto mb-3" />
              <p className="font-semibold">24/7 erreichbar</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <CreditCard className="w-12 h-12 text-[#FFC107] mx-auto mb-3" />
              <p className="font-semibold">Bargeldlose Zahlung</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <Car className="w-12 h-12 text-[#FFC107] mx-auto mb-3" />
              <p className="font-semibold">Moderne Fahrzeuge</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a 
              href="tel:07621642264" 
              className="inline-flex items-center justify-center gap-2 bg-[#FFC107] text-black px-8 py-4 rounded-lg text-lg shadow-lg"
              whileHover={buttonHover}
              whileTap={{ scale: 0.98 }}
            >
              <Phone className="w-5 h-5" />
              Jetzt anrufen
            </motion.a>
            <motion.a 
              href="https://wa.me/4917257009865" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-lg text-lg shadow-lg"
              whileHover={buttonHover}
              whileTap={{ scale: 0.98 }}
              animate={{
                scale: [1, 1.04, 1],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                repeatDelay: 3,
                ease: 'easeInOut'
              }}
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp schreiben
            </motion.a>
          </div>
        </div>
      </section>

      {/* 2. KURZVORSTELLUNG */}
      <motion.section 
        className="py-16 md:py-24 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Ihr Taxiunternehmen in Lörrach</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Zuverlässiger Taxi- & Fahrdienst, der Tag & Nacht für Sie verfügbar ist. 
            Wir bieten Ihnen persönlichen, pünktlichen und komfortablen Service – 
            für Privatkunden, Senioren, Patienten und Geschäftsreisende.
          </p>
        </div>
      </motion.section>

      {/* 3. LEISTUNGEN */}
      <motion.section 
        className="py-16 md:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl text-center mb-12">Unsere Leistungen</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Krankenfahrten */}
            <motion.div 
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow cursor-pointer"
              whileHover={cardHover}
            >
              <div className="w-14 h-14 flex items-center justify-center mb-4">
                <img src={medicalIcon} alt="Krankenfahrten" className="w-14 h-14 object-contain" />
              </div>
              <h3 className="text-xl mb-3">Krankenfahrten</h3>
              <p className="text-gray-600">
                Zuverlässige Fahrten zu Arztbesuchen, Therapien und Klinikaufenthalten. 
                Pünktlich und komfortabel.
              </p>
            </motion.div>

            {/* Dialysefahrten */}
            <motion.div 
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow cursor-pointer"
              whileHover={cardHover}
            >
              <div className="w-14 h-14 flex items-center justify-center mb-4">
                <img src={medicalIcon} alt="Dialysefahrten" className="w-14 h-14 object-contain" />
              </div>
              <h3 className="text-xl mb-3">Dialysefahrten</h3>
              <p className="text-gray-600">
                Regelmäßige Fahrten zur Dialyse – verlässlich, termingerecht und mit besonderer Sorgfalt.
              </p>
            </motion.div>

            {/* Chemofahrten & Bestrahlungsfahrten */}
            <motion.div 
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow cursor-pointer"
              whileHover={cardHover}
            >
              <div className="w-14 h-14 flex items-center justify-center mb-4">
                <img src={medicalIcon} alt="Chemo- & Bestrahlungsfahrten" className="w-14 h-14 object-contain" />
              </div>
              <h3 className="text-xl mb-3">Chemo- & Bestrahlungsfahrten</h3>
              <p className="text-gray-600">
                Einfühlsame Begleitung zu wichtigen medizinischen Behandlungen mit maximaler Vorsicht.
              </p>
            </motion.div>

            {/* Schülerfahrten */}
            <motion.div 
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow cursor-pointer"
              whileHover={cardHover}
            >
              <div className="w-14 h-14 flex items-center justify-center mb-4">
                <img src={studentIcon} alt="Schülerfahrten" className="w-14 h-14 object-contain" />
              </div>
              <h3 className="text-xl mb-3">Schülerfahrten</h3>
              <p className="text-gray-600">
                Sichere und zuverlässige Beförderung von Schülern zur Schule und zurück nach Hause.
              </p>
            </motion.div>

            {/* Flughafentransfer */}
            <motion.div 
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow cursor-pointer"
              whileHover={cardHover}
            >
              <div className="w-14 h-14 flex items-center justify-center mb-4">
                <img src={airplaneIcon} alt="Flughafentransfer" className="w-14 h-14 object-contain" />
              </div>
              <h3 className="text-xl mb-3">Flughafentransfer</h3>
              <p className="text-gray-600">
                Komfortable Fahrten zu allen großen Flughäfen – Basel, Zürich, Frankfurt und mehr.
              </p>
            </motion.div>

            {/* Kurierfahrten */}
            <motion.div 
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow cursor-pointer overflow-hidden"
              whileHover={cardHover}
            >
              <div className="w-full h-32 mb-4 bg-gray-200 rounded-lg flex items-center justify-center">
                <Package className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl mb-3">Kurierfahrten</h3>
              <p className="text-gray-600">
                Schnelle und sichere Kurier- und Transportfahrten für wichtige Dokumente und Pakete.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 4. FAHRZEUGE & KOMFORT */}
      <motion.section 
        className="py-16 md:py-24 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl text-center mb-12">Moderne & komfortable Fahrzeuge</h2>
          
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-[#FFC107] flex-shrink-0 mt-1" />
                  <span className="text-lg">Mercedes E-Klasse und moderne Fahrzeuge</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-[#FFC107] flex-shrink-0 mt-1" />
                  <span className="text-lg">Komfortabel & stets gepflegt</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-[#FFC107] flex-shrink-0 mt-1" />
                  <span className="text-lg">Klimatisiert & geräumig</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-[#FFC107] flex-shrink-0 mt-1" />
                  <span className="text-lg">Ideal für lange & medizinische Fahrten</span>
                </li>
              </ul>
            </div>
            
            <div className="order-1 md:order-2 rounded-xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1745944190163-c500fc005c38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXJjZWRlcyUyMGx1eHVyeSUyMGludGVyaW9yfGVufDF8fHx8MTc2Njc2NTMwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Mercedes E-Klasse Innenraum"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* 5. ZAHLUNG & SERVICE */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl text-center mb-12">Bequem bezahlen</h2>
          
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 bg-[#FFC107]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-[#FFC107]" />
              </div>
              <h3 className="text-lg mb-2">Bargeldlos</h3>
              <p className="text-gray-600">In jedem Fahrzeug möglich</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 bg-[#FFC107]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-[#FFC107]" />
              </div>
              <h3 className="text-lg mb-2">Barzahlung</h3>
              <p className="text-gray-600">Selbstverständlich möglich</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 bg-[#FFC107]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-[#FFC107]" />
              </div>
              <h3 className="text-lg mb-2">Einfache Bestellung</h3>
              <p className="text-gray-600">Per Telefon & WhatsApp</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STANDORT & EINSATZGEBIET */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl text-center mb-12">Unser Standort</h2>
          
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-start gap-3 mb-6">
                <MapPin className="w-6 h-6 text-[#FFC107] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl mb-2">Adresse</h3>
                  <p className="text-gray-700">
                    Tumringerstraße 270<br />
                    79539 Lörrach<br />
                    Deutschland
                  </p>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-6">
                <p className="text-lg">
                  <strong>Einsatzgebiet:</strong><br />
                  Lörrach & Umgebung<br />
                  <span className="text-gray-600">Fernfahrten auf Anfrage</span>
                </p>
              </div>
            </div>
            
            <div className="bg-gray-200 rounded-xl overflow-hidden h-[400px] flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  Google Maps Integration<br />
                  Tumringerstraße 270, 79539 Lörrach
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. KONTAKT / BESTELLUNG */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl text-center mb-12">Jetzt Taxi bestellen</h2>
          
          <div className="max-w-3xl mx-auto space-y-12">
            {/* Kontaktinformationen */}
            <div className="space-y-6">
              <h3 className="text-2xl mb-6">Kontaktieren Sie uns</h3>
              
              <a 
                href="tel:07621642264" 
                className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors border border-white/20"
              >
                <div className="w-12 h-12 bg-[#FFC107] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Telefon</p>
                  <p className="text-xl">07621 64 2 64</p>
                </div>
              </a>
              
              <a 
                href="https://wa.me/4917257009865" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors border border-white/20"
              >
                <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">WhatsApp</p>
                  <p className="text-xl">+49 172 570 9865</p>
                </div>
              </a>
              
              <a 
                href="mailto:info@taxispeedycar.de" 
                className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors border border-white/20"
              >
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">E-Mail</p>
                  <p className="text-xl">info@taxispeedycar.de</p>
                </div>
              </a>
            </div>
            
            {/* Kontaktformular */}
            <div>
              <h3 className="text-2xl mb-6">Fahrt anfragen</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
                    placeholder="Ihr Name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm mb-2">E-Mail</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
                    placeholder="Ihre E-Mail-Adresse"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm mb-2">Nachricht</label>
                  <textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FFC107] resize-none"
                    placeholder="Ihre Nachricht (z.B. Abholort, Zielort, Datum, Uhrzeit)"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-[#FFC107] text-black px-6 py-4 rounded-lg text-lg hover:bg-[#FFB300] transition-colors shadow-lg"
                >
                  Fahrt anfragen
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Car className="w-8 h-8 text-[#FFC107]" />
              <span className="text-2xl text-white">TaxiSpeedyCar</span>
            </div>
            <p className="text-lg mb-6">24/7 erreichbar – Tag & Nacht</p>
            
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <a href="#impressum" className="hover:text-white transition-colors">
                Impressum
              </a>
              <a href="#datenschutz" className="hover:text-white transition-colors">
                Datenschutz
              </a>
              <a href="#sitemap" className="hover:text-white transition-colors">
                Sitemap
              </a>
            </div>
            
            <div className="border-t border-gray-700 pt-6">
              <p className="text-sm text-gray-400">
                © {new Date().getFullYear()} TaxiSpeedyCar Lörrach. Alle Rechte vorbehalten.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4 z-40 md:hidden border-t border-gray-200">
        <div className="flex gap-3">
          <motion.a 
            href="tel:07621642264" 
            className="flex-1 flex items-center justify-center gap-2 bg-[#FFC107] text-black px-6 py-3 rounded-lg shadow-md"
            whileHover={buttonHover}
            whileTap={{ scale: 0.98 }}
          >
            <Phone className="w-5 h-5" />
            <span>Anrufen</span>
          </motion.a>
          <motion.a 
            href="https://wa.me/4917257009865" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg shadow-md"
            whileHover={buttonHover}
            whileTap={{ scale: 0.98 }}
            animate={{
              scale: [1, 1.04, 1],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              repeatDelay: 3,
              ease: 'easeInOut'
            }}
          >
            <MessageCircle className="w-5 h-5" />
            <span>WhatsApp</span>
          </motion.a>
        </div>
      </div>
    </div>
  );
}