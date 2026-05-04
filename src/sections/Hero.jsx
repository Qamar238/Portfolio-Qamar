import { motion } from 'framer-motion'
import { FiDownload, FiArrowDown } from 'react-icons/fi'
import developerImg from '../assets/developer.png'

const socialLinks = [
  { label: 'Email', href: 'mailto:qamarpvt86@gmail.com' },
  { label: 'WhatsApp', href: 'https://wa.me/919004802391' },
  { label: 'GitHub', href: 'https://github.com/' },
]

const floatVariants = {
  animate: {
    y: [0, -18, 0],
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
  },
}

export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Background Blobs */}
      <div className="blob w-[600px] h-[600px] bg-primary top-[-10%] left-[-10%]" />
      <div className="blob w-[500px] h-[500px] bg-cyan-500 bottom-[-10%] right-[-5%]" />
      <div className="blob w-[300px] h-[300px] bg-amber-500 top-[40%] left-[60%]" />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-sm text-white/70"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for freelance work
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white/60 text-lg font-medium mb-4 font-inter tracking-wide"
          >
            Hello, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 leading-none tracking-tight"
          >
            <span className="gradient-text">Shaikh</span>
            <br />
            <span className="text-white">Qamar Abbas</span>
          </motion.h1>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center gap-3 justify-center lg:justify-start mb-6"
          >
            <div className="h-px w-10 bg-gradient-to-r from-primary to-transparent" />
            <span className="text-xl md:text-2xl font-semibold text-white/80">Web Developer</span>
            <div className="h-px w-10 bg-gradient-to-l from-secondary to-transparent" />
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-white/50 text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10 font-inter"
          >
            I craft scalable, high-performance web applications using modern technologies and AI tools — transforming ideas into exceptional digital experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 justify-center lg:justify-start mb-12"
          >
            <motion.button
              onClick={() => scrollToSection('projects')}
              className="btn-primary flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              id="view-work-btn"
            >
              View My Work
            </motion.button>

            <motion.a
              href="/resume.pdf"
              download="QAMAR_CV.pdf"
              className="btn-outline flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              id="download-resume-btn"
            >
              <FiDownload className="text-base" />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Social / Contact Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/40 hover:text-primary transition-colors px-3 py-1 rounded-full border border-white/10 hover:border-primary/40"
              >
                {s.label}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-shrink-0"
          variants={floatVariants}
          whileInView="animate"
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            {/* Avatar Card */}
            <div className="glass-card rounded-3xl p-1 shadow-glow">
              <div
                className="w-72 h-72 md:w-80 md:h-80 rounded-3xl relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #12122a, #1a1a35)' }}
              >
                {/* Developer Photo */}
                <img
                  src={developerImg}
                  alt="Shaikh Qamar Abbas - Web Developer"
                  className="w-full h-full object-cover object-top"
                />

                {/* Subtle gradient overlay at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-24"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,26,0.85), transparent)' }}
                />

                {/* Name tag at bottom */}
                <div className="absolute bottom-3 left-0 right-0 text-center z-10">
                  <div className="text-white/90 text-xs font-semibold tracking-widest uppercase">Web Developer</div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-primary/80" />
                <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-cyan-500/80" />
                <div className="absolute bottom-4 left-4 w-3 h-3 rounded-full bg-amber-500/60" />
                <div className="absolute bottom-4 right-4 w-3 h-3 rounded-full bg-primary/60" />
              </div>
            </div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -left-8 top-8 glass-card rounded-2xl px-3 py-2 text-xs font-semibold"
            >
              <span className="text-emerald-400">⚡</span> React Dev
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -right-8 bottom-12 glass-card rounded-2xl px-3 py-2 text-xs font-semibold"
            >
              <span className="text-amber-400">🚀</span>Future-Ready
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="absolute -left-6 bottom-6 glass-card rounded-2xl px-3 py-2 text-xs font-semibold"
            >
              <span className="text-cyan-400">📍</span> Mumbai
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
        id="scroll-indicator"
      >
        <span className="text-xs tracking-widest uppercase font-inter">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FiArrowDown className="text-lg" />
        </motion.div>
      </motion.button>
    </section>
  )
}
