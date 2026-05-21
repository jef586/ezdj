import React, { useState } from 'react';
import { 
  Music, 
  Headphones, 
  Zap, 
  CheckCircle2, 
  MessageCircle, 
  Smartphone, 
  CreditCard, 
  ChevronDown, 
  Star,
  Download,
  ShieldCheck,
  Disc,
  PartyPopper,
  Car,
  Home,
  Crown,
  Check,
  Video,
  Mic2,
  ListMusic,
  Instagram,
  Facebook,
  Play
} from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import parlanteImg from './parlante.webp';
import djImg from './sdf.jpeg';
import tikasLogo from './tikas.png';
import demoVideo from './demo-video.mp4';
import tutorialVideo from './tutorial-descarga.mp4';
import ChatWidget from './components/ChatWidget';

const App = () => {
  const [showTutorial, setShowTutorial] = useState(false);
  const speakerRef = React.useRef(null);

  React.useEffect(() => {
    if (speakerRef.current) {
      const tl = gsap.timeline({ repeat: -1 });
      
      // Simulación de un compás de 4/4 de música dance (Más lento y sutil)
      // Golpe 1
      tl.to(speakerRef.current, { scale: 1.08, duration: 0.2, ease: "power1.out" })
        .to(speakerRef.current, { scale: 1, duration: 0.4, ease: "power1.in" })
        
        // Vibración mínima (más lenta)
        .to(speakerRef.current, { x: 0.5, y: -0.5, duration: 0.1, repeat: 1, yoyo: true })
        
        // Golpe 2
        .to(speakerRef.current, { scale: 1.05, duration: 0.2, ease: "power1.out" })
        .to(speakerRef.current, { scale: 1, duration: 0.4, ease: "power1.in" })
        
        // Golpe 3
        .to(speakerRef.current, { scale: 1.08, duration: 0.2, ease: "power1.out" })
        .to(speakerRef.current, { scale: 1, duration: 0.4, ease: "power1.in" })
        
        // Golpe 4
        .to(speakerRef.current, { scale: 1.05, duration: 0.2, ease: "power1.out" })
        .to(speakerRef.current, { scale: 1, duration: 0.4, ease: "power1.in" });

      // Animación del brillo (Más lenta)
      gsap.to(speakerRef.current, {
        filter: "drop-shadow(0 0 30px rgba(139,92,246,0.5))",
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      
      // Mantener brillo base constante
      gsap.set(speakerRef.current, { brightness: 1 });
    }
  }, []);

  const whatsappNumber = "5492622592744"; // Número de Ezequiel actualizado
  const baseWhatsappLink = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=`;
  
  const getWhatsappLink = (message) => `${baseWhatsappLink}${encodeURIComponent(message)}`;

  const packs = [
    {
      id: 'essential',
      name: 'Pack Básico',
      price: '$13.000',
      subtitle: 'Música 2026 y Retro, 4.000 canciones y más de 50 carpetas',
      color: 'from-blue-500 to-dj-purple',
      icon: <Music className="text-white" />,
      whatsappMsg: 'Hola Ezequiel, quiero comprar el PACK BÁSICO, pásame el Alias por favor',
      features: [
        { title: 'Música 320kbps MP3', items: ['Cumbia 2026', 'Cuarteto 2026', 'Reggaetón 2026', 'Disco 80/90', 'RKT', 'Folclore ARG', 'Guaracha', 'Techengue', 'Rock and Roll', 'Cumbia Retro', 'Electrónica', 'Bachata', 'Y mucho más'] },
        { title: 'Karaoke (Con Letra)', items: ['Cuarteto', 'Cumbia', 'Folklore', 'Reggaetón', 'RKT', 'Rock Nacional'] }
      ]
    },
    {
      id: 'premium',
      name: 'Pack Ultra Premium',
      price: '$35.000',
      subtitle: 'Música 2026 y Retro con 300.000 canciones, Enganchados, Video Clips, Programa para DJ y efectos de sonido',
      color: 'from-dj-purple to-dj-pink',
      premium: true,
      icon: <Crown className="text-white" />,
      whatsappMsg: 'Hola Ezequiel, quiero comprar el PACK ULTRA PREMIUM pásame el Alias por favor',
      features: [
        { title: 'Música & Enganchados', items: ['Todo el Pack Básico', '300.000 Canciones', 'Enganchados Premium', 'Cumbia', 'Cuarteto', 'Reggaeton', 'Música disco', 'RKT', 'Rock nacional', 'Guaracha', 'Cachengue', 'Y mucho más'] },
        { title: 'Video Clips 1080 HD', items: ['Videos Full HD 1080p', 'Bachata', 'Cumbia', 'Reggaetón', 'RKT', 'Videos 50/60', 'Baladas 80/90', 'Enganchados Video', 'Dj Tao / Un Poco de Ruido'] },
        { title: 'Efectos & DJ Tools', items: ['Curso de DJ incluido', 'Intro para DJ\'S', 'Samples', 'Efectos de Sonido', 'Virtual DJ PRO Infinity', 'Soporte Windows 8/10/11'] },
        { title: 'Karaoke PREMIUM', items: ['Cumbia Santafesina', 'Latinos Retros', 'Rock Nacional 1 y 2', 'Karaoke FIESTA', 'Karaoke Retro', 'Trap'] }
      ]
    }
  ];

  const payments = [
    "Transferencia", "Mercado Pago", "Cuenta DNI", 
    "Naranja X", "Ualá", "BNA"
  ];

  const faqs = [
    {
      q: "¿Cómo se entrega el pack?",
      a: "Una vez confirmado el pago, te enviamos un link de descarga directa (Google Drive o Mega) para que lo bajes cuando quieras."
    },
    {
      q: "¿En qué formato viene la música?",
      a: "Toda la música está en formato MP3 de alta calidad (320kbps), compatible con cualquier controlador DJ, auto o celular."
    },
    {
      q: "¿Es compatible con programas de DJ?",
      a: "Sí, es 100% compatible con Virtual DJ, Serato, Rekordbox, Traktor y cualquier otro software."
    }
  ];

  const testimonials = [
    { name: "Julio Federico Sanchez", text: "Lo adquirí hace un año y está buenísimo es más por equivocación hice dos veces el depósito y al reclamar al instante me reintegraron. Gracias por la excelente atención y confiabilidad.", city: "La Pampa" },
    { name: "Omar Andrés Hernández", text: "Excelente atención. No hace falta ni que te desée suerte, porque la confianza se gana con excelencia en lo que se trabaja, y cordialidad en el trato con las personas.", city: "Cliente Verificado" },
    { name: "Benja Benja Benja", text: "Perfecto todo en tiempo y forma muy recomendable", city: "Cliente Verificado" },
    { name: "Edgardo Uzqueda", text: "El mejor y el más confiable, lo elijo hace dos años. Genio", city: "Cliente Verificado" },
    { name: "Carlos Vergara", text: "Muy buena atención excelente música 🎶", city: "Cliente Verificado" }
  ];

  return (
    <div className="min-h-screen bg-dj-dark text-white selection:bg-dj-purple selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-morphism py-4 px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Disc className="text-dj-purple animate-spin-slow" />
          <span className="text-xl font-bold tracking-tighter uppercase">Ezequiel Martinez</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-dj-purple/20 rounded-full blur-[120px] -z-10"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <div className="mb-8">
            <img 
              ref={speakerRef}
              src={parlanteImg} 
              alt="Parlante con música de fiesta para DJ" 
              className="w-40 h-40 md:w-64 md:h-64 object-contain"
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-white via-dj-purple to-dj-pink bg-clip-text text-transparent leading-tight text-center mb-8">
            Packs de Música <br /> 2026 & Retro
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto text-center">
            Selecciones exclusivas para DJs y amantes de la música. Calidad garantizada en cada pack.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a 
              href="https://youtu.be/M62Lht08nWM?si=z4HFxpBVMHW5yR4o"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-dj-purple hover:bg-dj-purple/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-3 neon-border"
            >
              Ver Demo
              <Play size={20} fill="currentColor" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Video Demo Section */}
      <section className="py-10 px-6 flex justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(139,92,246,0.3)] border-[8px] border-white/10 max-w-4xl w-full bg-dj-dark"
        >
          <div className="aspect-video w-full h-full relative">
            <video 
              src={demoVideo}
              className="w-full h-full object-cover"
              autoPlay 
              loop 
              muted 
              playsInline
              controls
            />
          </div>
        </motion.div>
      </section>

      {/* Sección de Packs */}
      <section id="packs" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4">Elegí tu Pack</h2>
          <p className="text-gray-400 text-xl">Calidad Premium 320kbps en todos los archivos</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {packs.map((pack) => (
            <motion.div 
              key={pack.id}
              whileHover={{ y: -10 }}
              className={`relative glass-morphism rounded-3xl overflow-hidden border ${pack.premium ? 'border-dj-pink/50 ring-2 ring-dj-pink/20' : 'border-white/10'}`}
            >
              {pack.premium && (
                <div className="absolute top-0 right-0 bg-dj-pink text-white px-6 py-2 rounded-bl-2xl font-black text-sm uppercase tracking-widest flex items-center gap-2">
                  <Crown size={16} fill="currentColor" />
                  Más Vendido
                </div>
              )}

              <div className={`p-8 bg-gradient-to-br ${pack.color} opacity-90`}>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                  {pack.icon}
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-3xl font-black text-white">{pack.name}</h3>
                  <span className="text-2xl font-black text-white bg-white/20 px-3 py-1 rounded-lg backdrop-blur-sm">
                    {pack.price}
                  </span>
                </div>
                <p className="text-white/80 font-medium">{pack.subtitle}</p>
                {pack.premium && (
                  <div className="mt-6 bg-yellow-400/20 border border-yellow-400/50 rounded-xl p-3 text-center shadow-[0_0_15px_rgba(250,204,21,0.3)]">
                    <p className="text-yellow-300 font-black text-sm md:text-base uppercase tracking-widest">
                      Acceso de por vida y Actualizaciones de por vida
                    </p>
                  </div>
                )}
              </div>

              <div className="p-8 space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  {pack.features.map((feature, fIdx) => (
                    <div key={fIdx} className="space-y-3">
                      <h4 className="text-dj-cyan font-black text-sm uppercase tracking-wider flex items-center gap-2">
                        {feature.title.includes('Video') ? <Video size={16} /> : feature.title.includes('Karaoke') ? <Mic2 size={16} /> : <ListMusic size={16} />}
                        {feature.title}
                      </h4>
                      <ul className="space-y-2">
                        {feature.items.map((item, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-2 text-gray-300 text-sm">
                            <Check size={14} className="text-dj-purple mt-1 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <a 
                  href={getWhatsappLink(pack.whatsappMsg)}
                  className={`w-full py-5 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-3 ${
                    pack.premium 
                    ? 'bg-dj-pink hover:bg-dj-pink/90 text-white shadow-lg shadow-dj-pink/20' 
                    : 'bg-white text-dj-dark hover:bg-gray-200'
                  }`}
                >
                  <MessageCircle size={24} fill="currentColor" />
                  Pedir por WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Para quién es ideal (Simplificado o actualizado) */}
      <section className="py-20 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 uppercase tracking-tighter">Perfecto para...</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { icon: <PartyPopper />, title: "Eventos", desc: "Cumples y Casamientos" },
              { icon: <Zap />, title: "Previa", desc: "Asados con amigos" },
              { icon: <Headphones />, title: "DJs", desc: "Mixes Profesionales" },
              { icon: <Car />, title: "Viajes", desc: "Música en el Auto" }
            ].map((item, idx) => (
              <div key={idx} className="text-center p-6 rounded-2xl bg-dj-dark border border-white/5">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-dj-purple/10 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 text-dj-purple">
                  {item.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-1">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo comprar */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Cómo comprar</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: "1", title: "Elegís tu Pack", desc: "Básico o Ultra Premium." },
            { step: "2", title: "WhatsApp", desc: "Me escribís al toque." },
            { step: "3", title: "Recibís", desc: "Pagás y te envío el link." }
          ].map((item, idx) => (
            <div key={idx} className="glass-morphism p-8 rounded-3xl text-center relative border border-white/5">
              <div className="text-6xl font-black text-white/5 absolute top-4 left-1/2 -translate-x-1/2">0{item.step}</div>
              <h4 className="text-xl font-black mb-2 relative z-10">{item.title}</h4>
              <p className="text-gray-400 relative z-10">{item.desc}</p>
            </div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <button
            onClick={() => setShowTutorial(true)}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-dj-purple/50 rounded-2xl transition-all duration-300 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]"
          >
            <div className="absolute inset-0 bg-dj-purple/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            <div className="relative flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-dj-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play size={20} className="text-dj-purple fill-current ml-1" />
              </div>
              <div className="text-left">
                <p className="text-xs text-dj-purple font-bold uppercase tracking-wider mb-0.5">Video Tutorial</p>
                <p className="text-lg font-bold text-white leading-none">Mirá cómo descargar</p>
              </div>
            </div>
          </button>
        </motion.div>
      </section>

      {/* Pagos */}
      <section className="py-20 px-6 bg-dj-purple/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-black mb-10 flex items-center justify-center gap-3 uppercase tracking-widest">
            <CreditCard className="text-dj-purple" />
            Pagos
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {payments.map((pay, i) => (
              <span key={i} className="px-5 py-2 rounded-xl border border-white/10 bg-white/5 text-gray-300 font-bold text-sm">
                {pay}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de Referencias / Testimonios */}
      <section className="py-20 px-6 bg-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">Lo que dicen mis clientes</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-morphism p-8 rounded-3xl border border-white/5 relative group hover:border-dj-purple/50 transition-colors"
              >
                <div className="flex gap-1 mb-4 text-yellow-400">
                  {[...Array(5)].map((_, star) => <Star key={star} size={14} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-dj-purple/20 rounded-full flex items-center justify-center font-black text-dj-purple uppercase">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white leading-none mb-1">{t.name}</h4>
                    <span className="text-xs text-gray-500">{t.city}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Foto DJ Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative mb-8"
          >
            <div className="absolute inset-0 bg-dj-purple rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <img 
              src={djImg} 
              alt="Ezequiel Martinez DJ" 
              className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-dj-purple relative z-10 shadow-[0_0_50px_rgba(139,92,246,0.4)]"
            />
          </motion.div>
          <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter">Ezequiel Martinez</h2>
          <p className="text-dj-purple font-bold text-xl mb-8 uppercase tracking-[0.2em]">DJ & Productor</p>
          <a 
            href={getWhatsappLink("Hola Ezequiel, quiero contratar tus servicios o comprar un pack.")}
            className="bg-white text-dj-dark hover:bg-dj-purple hover:text-white px-8 py-4 rounded-full font-black transition-all transform hover:scale-105"
          >
            CONTACTO DIRECTO
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center flex flex-col items-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Disc className="text-dj-purple" />
          <span className="text-xl font-bold tracking-tighter uppercase">Ezequiel Martinez</span>
        </div>
        <p className="text-gray-500 text-sm mb-6">© 2026 Ezequiel Martinez - Packs Profesionales.</p>
        
        {/* Redes Sociales Icons */}
        <div className="flex justify-center gap-6 mb-12">
          <a 
            href={getWhatsappLink("Hola Ezequiel, quiero consultarte algo.")} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-dj-purple transition-all transform hover:scale-110"
            title="WhatsApp"
          >
            <MessageCircle size={24} />
          </a>
          <a 
            href="https://www.instagram.com/djeezemartinez" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-dj-purple transition-all transform hover:scale-110"
            title="Instagram"
          >
            <Instagram size={24} />
          </a>
          <a 
            href="https://www.facebook.com/profile.php?id=100090323682950" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-dj-purple transition-all transform hover:scale-110"
            title="Facebook"
          >
            <Facebook size={24} />
          </a>
        </div>
        
        <div className="flex flex-col items-center gap-4 pt-8 border-t border-white/5 w-full max-w-xs">
          <span className="text-gray-600 text-xs uppercase tracking-widest">Desarrollado por</span>
          <a 
            href="http://tikas.com.ar/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group transition-all hover:scale-105"
          >
            <img 
              src={tikasLogo} 
              alt="T´ikas Logo" 
              className="h-12 w-auto grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
            />
          </a>
        </div>
      </footer>

      {/* Chat Widget IA */}
      <ChatWidget />

      {/* Tutorial Modal */}
      {showTutorial && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setShowTutorial(false)}>
          <div className="relative w-full max-w-4xl bg-dj-dark rounded-3xl overflow-hidden border border-white/10 shadow-2xl" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setShowTutorial(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-white/20 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <div className="aspect-video w-full">
              <video 
                src={tutorialVideo} 
                className="w-full h-full object-contain bg-black"
                controls 
                autoPlay
              />
            </div>
            <div className="p-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">¿Cómo descargar tu Pack?</h3>
              <p className="text-gray-400">Te muestro paso a paso lo fácil que es tener tu música lista.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
