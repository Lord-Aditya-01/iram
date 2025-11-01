import { motion } from 'framer-motion';
import { Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative py-20 overflow-hidden">
      {/* Gradient accent */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, hsl(270 50% 15% / 0.6) 100%)'
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Closing quote */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <p className="text-2xl md:text-3xl lg:text-4xl font-display italic text-neutral-white leading-relaxed mb-8">
            "When you speak with presence, something shifts —{' '}
            <span className="text-gradient-gold">technology begins to feel</span>."
          </p>
          
          <a
            href="#about"
            className="inline-block text-accent hover:text-accent/80 font-display transition-colors border-b border-accent/30 hover:border-accent/60 pb-1 focus:outline-none focus:ring-2 focus:ring-yellow-200" aria-label="Learn more about Ira"
          >
            Follow Ira to Learn More →
          </a>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent mb-12" />

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center gap-8 mb-8"
        >
          <a
            href="https://www.instagram.com/ira_m_ai?igsh=MTZlbzg0dHI5MW16aA=="
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-card/50 backdrop-blur-sm border border-accent/20 flex items-center justify-center hover:bg-accent/20 hover:border-accent/40 transition-all group focus:outline-none focus:ring-2 focus:ring-yellow-200"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5 text-accent group-hover:text-yellow-400 group-focus:text-yellow-400 group-hover:drop-shadow-[0_0_10px_gold] transition-transform" />
          </a>
          <a
            href="https://www.linkedin.com/company/ira-m/?viewAsMember=true&fbclid=PAb21jcANycqlleHRuA2FlbQIxMQABpzQId6KUlJsZeWFbEaGT9vhpf7iBRjnWT734BcBlbjcpPLdvhibXqsvPgbkb_aem_lNZQLuS-wgWthhqXJWbPRA"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-card/50 backdrop-blur-sm border border-accent/20 flex items-center justify-center hover:bg-accent/20 hover:border-accent/40 transition-all group focus:outline-none focus:ring-2 focus:ring-yellow-200"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5 text-accent group-hover:text-yellow-400 group-focus:text-yellow-400 group-hover:drop-shadow-[0_0_10px_gold] transition-transform" />
          </a>
          <a
            href="#"
            className="w-12 h-12 rounded-full bg-card/50 backdrop-blur-sm border border-accent/20 flex items-center justify-center hover:bg-accent/20 hover:border-accent/40 transition-all group focus:outline-none focus:ring-2 focus:ring-yellow-200"
            aria-label="Newsletter"
          >
            <Mail className="w-5 h-5 text-accent group-hover:text-yellow-400 group-focus:text-yellow-400 group-hover:drop-shadow-[0_0_10px_gold] transition-transform" />
          </a>
        </motion.div>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center text-neutral-medium text-sm font-sans"
        >
          © 2025 Ira — The Art of AI Whispering
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
