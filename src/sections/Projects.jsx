import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

const projects = [
  {
    id: 1,
    title: 'Gym Website',
    description:
      'A high-energy fitness brand website with workout plans, trainer profiles, and membership tiers — built for performance and conversions.',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    color: '#ef4444',
    glow: 'rgba(239,68,68,0.25)',
    emoji: '💪',
    thumbnail: '/gymfit.png',
    live: 'https://qamar-fitness.vercel.app/',
    github: 'https://github.com/Qamar238/QamarFitness.git',
  },
  {
    id: 2,
    title: 'Salon Booking Website',
    description:
      'An elegant appointment booking platform for salons — real-time slot selection, service catalog, and smooth UX for clients.',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    color: '#ec4899',
    glow: 'rgba(236,72,153,0.25)',
    emoji: '✂️',
    thumbnail: '/salon.png',
    live: 'https://qamar-salon.vercel.app/',
    github: 'https://github.com/Qamar238/salon.git',
  },
  {
    id: 3,
    title: 'E-commerce UI',
    description:
      'A sleek, modern e-commerce storefront UI with product grids, filters, cart animations, and a polished checkout flow.',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.25)',
    emoji: '🛍️',
    thumbnail: '/ecom.png',
    live: 'https://medicine-hub-seven.vercel.app/',
    github: 'https://github.com/Qamar238/medicine-hub.git',
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description:
      'A premium personal portfolio with dark glassmorphism design, Framer Motion animations, and a fully responsive layout.',
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion'],
    color: '#7c3aed',
    glow: 'rgba(124,58,237,0.25)',
    emoji: '🌐',
    thumbnail: '/Portfolio.png',
    live: '#',
    github: '#',
  },
  {
    id: 5,
    title: 'Business Landing Page',
    description:
      'A conversion-focused SaaS landing page with hero section, feature highlights, testimonials, pricing table, and CTA.',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.25)',
    emoji: '🚀',
    thumbnail: '/scale.png',
    live: 'https://scaleecom.in/',
    github: 'https://github.com/Qamar238/meesho-autofill-tool.git',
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

function ProjectCard({ project }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -10, boxShadow: `0 30px 80px ${project.glow}` }}
      className="glass-card rounded-3xl overflow-hidden group transition-all duration-500 flex flex-col"
      style={{ border: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Top Banner */}
      <div
        className="h-48 flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${project.color}18, ${project.color}08)` }}
      >
        {project.thumbnail ? (
          /* Thumbnail image for projects that have one */
          <>
            <img
              src={project.thumbnail}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            {/* Dark gradient overlay */}
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.55) 100%)` }}
            />
            {/* Emoji badge */}
            <span className="absolute bottom-3 left-4 text-2xl z-10">{project.emoji}</span>
          </>
        ) : (
          /* Default emoji banner */
          <>
            {/* Decorative glow */}
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at center, ${project.color}20 0%, transparent 70%)`,
              }}
            />
            {/* Animated rings */}
            <div
              className="absolute w-32 h-32 rounded-full border opacity-20"
              style={{ borderColor: project.color, animation: 'spin 12s linear infinite' }}
            />
            <div
              className="absolute w-48 h-48 rounded-full border opacity-10"
              style={{ borderColor: project.color, animation: 'spin 18s linear infinite reverse' }}
            />
            <span className="text-6xl relative z-10 group-hover:scale-110 transition-transform duration-500">
              {project.emoji}
            </span>
          </>
        )}
        {/* Tag pill */}
        <div
          className="absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full z-10"
          style={{ background: `${project.color}25`, color: project.color, border: `1px solid ${project.color}40` }}
        >
          #{project.id.toString().padStart(2, '0')}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-bold text-xl text-white mb-2 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className="text-white/50 text-sm leading-relaxed mb-5 font-inter flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-lg font-medium"
              style={{
                background: 'rgba(255,255,255,0.05)',
                color: 'rgba(255,255,255,0.5)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <motion.a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300"
            style={{
              background: `linear-gradient(135deg, ${project.color}, ${project.color}bb)`,
              boxShadow: `0 0 20px ${project.glow}`,
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            id={`live-demo-${project.id}`}
          >
            <FiExternalLink className="text-sm" />
            Live Demo
          </motion.a>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold btn-outline"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            id={`github-${project.id}`}
          >
            <FiGithub className="text-sm" />
            GitHub
          </motion.a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="blob w-[450px] h-[450px] bg-amber-500 top-[-5%] right-[-8%]" />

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
            — What I've Built —
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            My <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            A selection of work I'm proud of — each one crafted with care.
          </motion.p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
