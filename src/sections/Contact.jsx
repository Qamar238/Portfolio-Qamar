import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import emailjs from 'emailjs-com'

const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'qamarpvt86@gmail.com',
    href: 'mailto:qamarpvt86@gmail.com',
    color: '#7c3aed',
    glow: 'rgba(124,58,237,0.3)',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+91 9004802391',
    href: 'tel:+919004802391',
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.3)',
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '+91 9004802391',
    href: 'https://wa.me/919004802391',
    color: '#25d366',
    glow: 'rgba(37,211,102,0.3)',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: 'Mumbai, India',
    href: null,
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.3)',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()

    emailjs.send(
      'service_5c0zd3x',
      'template_veceizn',
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      },
      'j6R0jjVOwsSRtTLnB'
    )
      .then(() => {
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 4000)
        setForm({ name: '', email: '', phone: '', message: '' })
      })
      .catch((err) => {
        console.log(err)
      })
  }

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-primary top-10 left-[-10%]" />
      <div className="blob w-[350px] h-[350px] bg-cyan-500 bottom-10 right-[-8%]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            — Let's Connect —
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Have a project in mind? I'd love to hear about it. Let's build something great together.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={stagger}
            className="space-y-4"
          >
            <motion.h3 variants={fadeUp} className="text-2xl font-bold text-white mb-6">
              Contact Details
            </motion.h3>

            {contactInfo.map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                whileHover={{ scale: 1.03, x: 6 }}
                className="glass-card rounded-2xl p-5 flex items-center gap-4 transition-all duration-300"
                style={{ border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                >
                  <item.icon style={{ color: item.color }} className="text-xl" />
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-0.5 uppercase tracking-wider">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="text-white font-medium hover:text-primary transition-colors text-sm"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-white font-medium text-sm">{item.value}</span>
                  )}
                </div>
              </motion.div>
            ))}

            {/* WhatsApp CTA */}
            <motion.a
              variants={fadeUp}
              href="https://wa.me/919004802391"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-semibold text-white transition-all duration-300 mt-4"
              style={{
                background: 'linear-gradient(135deg, #25d366, #128c7e)',
                boxShadow: '0 0 30px rgba(37,211,102,0.3)',
              }}
              id="whatsapp-cta-btn"
            >
              <FaWhatsapp className="text-xl" />
              Chat on WhatsApp
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>

            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 space-y-5" id="contact-form">
              {/* Top accent */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

              {/* Name */}
              <div>
                <label className="text-white/50 text-sm font-medium mb-2 block" htmlFor="name">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Shaikh Qamar Abbas"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-primary/60 focus:bg-white/8 transition-all duration-300 text-sm font-inter"
                />
              </div>
              {/* Phone Number */}
              <div>
                <label className="text-white/50 text-sm font-medium mb-2 block" htmlFor="phone">
                  Phone Number (with country code)
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 1234567890"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-primary/60 focus:bg-white/8 transition-all duration-300 text-sm font-inter"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-white/50 text-sm font-medium mb-2 block" htmlFor="email">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-primary/60 focus:bg-white/8 transition-all duration-300 text-sm font-inter"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-white/50 text-sm font-medium mb-2 block" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-primary/60 focus:bg-white/8 transition-all duration-300 text-sm font-inter resize-none"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                className="btn-primary w-full flex items-center justify-center gap-2 py-3.5"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                id="send-message-btn"
              >
                {submitted ? (
                  <>
                    <span>✓</span> Message Sent!
                  </>
                ) : (
                  <>
                    <FiSend className="text-sm" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
