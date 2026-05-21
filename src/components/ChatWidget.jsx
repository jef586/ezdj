import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, MessageSquare, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '¡Hola! Soy tu asistente de packs de música. ¿En qué puedo ayudarte hoy? 😊' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showHandoff, setShowHandoff] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getResponse = (userInput) => {
    // Normalizar texto: minúsculas y quitar acentos básicos
    const input = userInput.toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    
    // 0. Saludos
    if (input === 'hola' || input === 'buenas' || input === 'buenos dias' || input === 'buenas tardes' || input === 'buenas noches' || input === 'hola como estas' || input === 'hola ezequiel') {
      return {
        reply: "¡Hola! 👋 Soy el asistente de Ezequiel. Estoy acá para darte toda la info sobre nuestros packs de música bailable. ¿Qué te gustaría consultar?",
        handoff: false
      };
    }

    // 1. Detección de Packs específicos (Básico/Inicial vs Premium)
    if (input.includes('basico') || input.includes('inicial') || input.includes('el primero') || input.includes('pack 1')) {
      return {
        reply: "El **Pack Básico** es ideal para empezar. Incluye Música 2026 y Retro, con 4.000 canciones y más de 50 carpetas. Sale solo $13.000. ¿Te gustaría saber cómo comprarlo?",
        handoff: false
      };
    }

    if (input.includes('premium') || input.includes('ultra') || input.includes('el mejor') || input.includes('mas completo') || input.includes('pack 2')) {
      return {
        reply: "El **Pack Ultra Premium** es nuestra opción más completa. Incluye Música 2026 y Retro con 300.000 canciones, Enganchados, Video Clips, Programa para DJ y efectos de sonido. **¡Tiene acceso y actualizaciones de por vida!** Sale $35.000. ¿Te interesa este?",
        handoff: false
      };
    }

    // 2. Información general de qué incluye / opciones
    if (input.includes('incluye') || input.includes('trae') || input.includes('tiene') || input.includes('que hay') || input.includes('info') || input.includes('informacion') || input.includes('opciones') || (input.includes('pack') && !input.includes('precio'))) {
      return {
        reply: "Tenemos dos opciones principales: \n1. **Pack Básico**: Música 2026 y Retro, 4.000 canciones y más de 50 carpetas ($13.000). \n2. **Pack Ultra Premium**: Música 2026 y Retro con 300.000 canciones, Enganchados, Video Clips y Programa para DJ ($35.000). \n¿De cuál te gustaría recibir más información?",
        handoff: false
      };
    }

    // 3. Géneros y estilos
    if (input.includes('genero') || input.includes('estilo') || input.includes('musica') || input.includes('tipo')) {
      return {
        reply: "¡De todo un poco! Cumbia, Cuarteto, Reggaetón 2026, Cachengue, RKT, Electrónica, Bachata, Rock, Folklore, Chamamé, House y una sección Retro muy completa. ¿Buscás algún género en particular?",
        handoff: false
      };
    }

    // 4. Videos y Karaoke
    if (input.includes('video') || input.includes('clip') || input.includes('hd') || input.includes('visual')) {
      return {
        reply: "Si buscás videos, el **Pack Premium DJ** es el indicado. Trae Video Clips en 1080 HD de todos los géneros, baladas, enganchados y contenido exclusivo de DJ Tao.",
        handoff: false
      };
    }

    if (input.includes('karaoke') || input.includes('letra') || input.includes('cantar')) {
      return {
        reply: "¡Sí! Ambos packs incluyen Karaoke. El Premium trae una colección mucho más amplia que incluye Cumbia Santafesina, Latinos Retros, Rock Nacional y Karaoke FIESTA.",
        handoff: false
      };
    }

    // 5. Calidad técnica
    if (input.includes('calidad') || input.includes('audio') || input.includes('kbps') || input.includes('sonido')) {
      return {
        reply: "La calidad es excelente: todos los archivos son MP3 a 320kbps. Están listos para sonar en boliches, eventos o en el auto sin perder fidelidad.",
        handoff: false
      };
    }

    // 6. DJ y Software
    if (input.includes('dj') || input.includes('programa') || input.includes('virtual') || input.includes('serato') || input.includes('rekordbox') || input.includes('traktor') || input.includes('mezclar')) {
      return {
        reply: "Nuestros packs son 100% compatibles con Virtual DJ, Serato, Rekordbox y Traktor. El Pack Premium incluso incluye el Virtual DJ PRO Infinity, intros y samples.",
        handoff: false
      };
    }

    // 7. Entrega y método
    if (input.includes('entrega') || input.includes('recibo') || input.includes('envi') || input.includes('link') || input.includes('descarga') || input.includes('mandas')) {
      return {
        reply: "La entrega es digital e instantánea. Al confirmar el pago, te enviamos un link de Google Drive o Mega para que descargues todo a tu PC o celu.",
        handoff: false
      };
    }

    // 8. Precios
    if (input.includes('precio') || input.includes('cuanto sale') || input.includes('costo') || input.includes('vale') || input.includes('valor') || input.includes('cuanto esta')) {
      return {
        reply: "Los precios actuales son:\n- **Pack Básico**: $13.000\n- **Pack Ultra Premium**: $35.000\n\nSon pagos únicos. ¿Te gustaría comprar alguno ahora?",
        handoff: false
      };
    }

    // 9. Intención de compra (WhatsApp Handoff)
    if (input.includes('comprar') || input.includes('interesa') || input.includes('pago') || input.includes('abonar') || input.includes('compro') || input.includes('lo quiero') || input.includes('quiero el pack') || input.includes('como hago')) {
      return {
        reply: "¡Buenísimo! 🙌 Para coordinar el pago y pasarte el link, hacé clic en el botón de abajo para hablar conmigo por WhatsApp.",
        handoff: true
      };
    }

    // 10. Respuestas afirmativas cortas (Sí, dale, ok)
    if (input === 'si' || input === 'si dale' || input === 'dale' || input === 'ok' || input === 'bueno' || input === 'perfecto' || input === 'genial' || input === 'obvio') {
      return {
        reply: "¡Dale! Para concretar la compra o sacarte las últimas dudas, escribinos por WhatsApp dándole clic al botón de aquí abajo 👇",
        handoff: true
      };
    }

    // 11. Respuestas negativas
    if (input === 'no' || input === 'no gracias' || input === 'noup' || input === 'despues') {
      return {
        reply: "¡No hay problema! Si necesitás algo más o te surge alguna duda después, acá voy a estar. ¡Saludos! 👋",
        handoff: false
      };
    }

    // Fallback
    return {
      reply: "No estoy seguro de haber entendido, pero puedo informarte sobre los Packs (Básico o Premium), géneros, calidad, precios o cómo comprar. ¿Qué necesitás saber? 😊",
      handoff: false
    };
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);

    // Simular tiempo de respuesta
    setTimeout(() => {
      const response = getResponse(userMsg);
      setMessages(prev => [...prev, { role: 'assistant', content: response.reply }]);
      if (response.handoff) {
        setShowHandoff(true);
      }
      setIsTyping(false);
    }, 800);
  };

  const whatsappNumber = "5492622592744"; 
  const whatsappMessage = "Hola, quiero comprar un pack de música bailable. ¿Qué opciones tenés y precio?";
  const whatsappLink = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 z-[1000]">
      {/* Botón Flotante */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-dj-purple text-white rounded-full flex items-center justify-center shadow-2xl neon-border relative"
      >
        {isOpen ? <X size={32} /> : <MessageSquare size={32} />}
      </motion.button>

      {/* Panel de Chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed md:absolute bottom-24 md:bottom-20 right-4 md:right-0 left-4 md:left-auto w-auto md:w-[400px] h-[calc(100vh-140px)] md:h-[500px] max-h-[600px] bg-dj-dark border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden glass-morphism"
          >
            {/* Header */}
            <div className="p-4 bg-dj-purple flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white leading-none">Asistente de Packs</h3>
                  <span className="text-xs text-white/70">En línea ahora</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Mensajes */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                      msg.role === 'user'
                        ? 'bg-dj-purple text-white rounded-tr-none'
                        : 'bg-white/10 text-gray-200 border border-white/5 rounded-tl-none'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/10 text-gray-400 p-3 rounded-2xl rounded-tl-none text-xs italic flex items-center gap-2">
                    <span className="flex gap-1">
                      <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></span>
                      <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    </span>
                    Asistente escribiendo...
                  </div>
                </div>
              )}
              {showHandoff && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-2"
                >
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white rounded-xl font-bold text-sm hover:scale-[1.02] transition-transform shadow-lg shadow-[#25D366]/20"
                  >
                    <ExternalLink size={16} />
                    Hablar por WhatsApp
                  </a>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/20">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-dj-purple transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="w-10 h-10 bg-dj-purple text-white rounded-xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dj-purple/80 transition-colors"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatWidget;
