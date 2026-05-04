import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiMapPin, FiMail, FiPhone, FiBook } from 'react-icons/fi'
import developerImg from '../assets/developer.png'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const stats = [
  { value: '5+', label: 'Projects Delivered' },
  { value: '1+', label: 'Years Experience' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '5+', label: 'Tech Stack' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="blob w-[400px] h-[400px] bg-primary top-10 right-[-10%]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-20"
        >
          <motion.p variants={fadeUp} className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            — Who I Am —
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            About <span className="gradient-text">Me</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Passionate about building things that live on the internet.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Card */}
            <div className="glass-card rounded-3xl p-8 relative">
              {/* Top accent line */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-14 h-14 rounded-2xl flex-shrink-0 overflow-hidden"
                  style={{ border: '2px solid rgba(124,58,237,0.5)', boxShadow: '0 0 12px rgba(124,58,237,0.3)' }}
                >
                  <img
                    src={developerImg}
                    alt="Shaikh Qamar Abbas"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">Shaikh Qamar Abbas</h3>
                  <p className="text-primary text-sm font-medium">Web Developer</p>
                </div>
              </div>

              <p className="text-white/60 leading-relaxed mb-6 font-inter text-[15px]">
                I'm a Web Developer based in Mumbai who specializes in building scalable, high-performance web applications. I leverage modern frameworks like React and Tailwind CSS alongside cutting-edge AI tools to deliver solutions that are fast, beautiful, and impactful.
              </p>

              <p className="text-white/60 leading-relaxed font-inter text-[15px]">
                My approach combines clean code principles with a keen eye for design — I believe great software should be as delightful to use as it is robust under the hood.
              </p>

              {/* Contact Info */}
              <div className="mt-8 space-y-3">
                {[
                  { icon: FiMapPin, label: 'Mumbai, India' },
                  { icon: FiMail, label: 'qamarpvt86@gmail.com', href: 'mailto:qamarpvt86@gmail.com' },
                  { icon: FiPhone, label: '+91 9004802391', href: 'tel:+919004802391' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 text-sm text-white/50">
                    <item.icon className="text-primary flex-shrink-0" />
                    {item.href ? (
                      <a href={item.href} className="hover:text-primary transition-colors">{item.label}</a>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
            </div>

            {/* Decorative element */}
            <div
              className="absolute -bottom-6 -right-6 w-40 h-40 rounded-3xl opacity-30"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', filter: 'blur(30px)' }}
            />
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04, y: -4 }}
                  className="glass-card rounded-2xl p-6 text-center cursor-default"
                >
                  <div className="text-4xl font-black gradient-text mb-1">{stat.value}</div>
                  <div className="text-white/50 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Philosophy Card */}
            <motion.div variants={fadeUp} className="glass-card rounded-2xl p-6">
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <span className="text-primary">✦</span> My Philosophy
              </h4>
              <p className="text-white/50 text-sm leading-relaxed font-inter">
                I believe in writing code that's not just functional, but maintainable and scalable. Every project is an opportunity to create something the end user will love — and something developers will be proud to maintain.
              </p>
            </motion.div>

            {/* Education Card */}
            <motion.div variants={fadeUp} className="glass-card rounded-2xl p-6 relative overflow-hidden">
              {/* Top gradient accent */}
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

              <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                <FiBook className="text-primary" />
                Education
              </h4>

              <div className="flex items-start gap-4">
                {/* Timeline dot */}
                <div className="flex flex-col items-center mt-1">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', boxShadow: '0 0 8px rgba(124,58,237,0.6)' }}
                  />
                  <div className="w-px flex-1 mt-1" style={{ background: 'linear-gradient(to bottom, rgba(124,58,237,0.4), transparent)', minHeight: '40px' }} />
                </div>

                <div className="flex-1">
                  <p className="text-white font-semibold text-[15px] leading-snug">
                    Bachelor of Computer Applications
                    <span className="text-primary font-bold"> (BCA)</span>
                  </p>
                  <p className="text-white/50 text-xs mt-1 font-inter">
                    Focused on Web Development &amp; Software Fundamentals
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <span
                      className="text-xs font-medium px-3 py-1 rounded-full"
                      style={{
                        background: 'rgba(124,58,237,0.15)',
                        border: '1px solid rgba(124,58,237,0.35)',
                        color: '#a78bfa',
                      }}
                    >
                      Graduated: December 2024
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeUp} className="flex gap-4">
              <motion.a
                href="#contact"
                className="btn-primary flex-1 text-center text-sm py-3"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                id="about-contact-btn"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="/resume.pdf"
                download="QAMAR_CV.pdf"
                className="btn-outline flex-1 text-center text-sm py-3"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                id="about-resume-btn"
              >
                Download CV
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
