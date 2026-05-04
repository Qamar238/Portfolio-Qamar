import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  SiHtml5, SiCss, SiTailwindcss, SiReact, SiBootstrap, SiJavascript,
} from 'react-icons/si'
import { FiCpu } from 'react-icons/fi'

const skills = [
  {
    name: 'HTML5',
    icon: SiHtml5,
    color: '#e34f26',
    glow: 'rgba(227,79,38,0.35)',
    level: 95,
    desc: 'Semantic markup & accessibility',
  },
  {
    name: 'CSS3',
    icon: SiCss,
    color: '#264de4',
    glow: 'rgba(38,77,228,0.35)',
    level: 90,
    desc: 'Animations, Flexbox & Grid',
  },
  {
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.35)',
    level: 92,
    desc: 'Utility-first modern styling',
  },
  {
    name: 'React',
    icon: SiReact,
    color: '#61dafb',
    glow: 'rgba(97,218,251,0.35)',
    level: 88,
    desc: 'Component-driven UI development',
  },
  {
    name: 'Bootstrap',
    icon: SiBootstrap,
    color: '#7952b3',
    glow: 'rgba(121,82,179,0.35)',
    level: 85,
    desc: 'Responsive grid systems',
  },
  {
    name: 'JavaScript',
    icon: SiJavascript,
    color: '#f7df1e',
    glow: 'rgba(247,223,30,0.35)',
    level: 87,
    desc: 'ES6+, async, DOM manipulation',
  },
  {
    name: 'AI Tools',
    icon: FiCpu,
    color: '#a78bfa',
    glow: 'rgba(167,139,250,0.35)',
    level: 80,
    desc: 'ChatGPT, Copilot, AI workflows',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

function SkillCard({ skill, index }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{
        scale: 1.06,
        y: -8,
        boxShadow: `0 20px 60px ${skill.glow}`,
        borderColor: `${skill.color}55`,
      }}
      className="glass-card rounded-2xl p-6 cursor-default group transition-all duration-300"
      style={{ border: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Icon */}
      <div className="mb-4 relative">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 group-hover:scale-110"
          style={{
            background: `${skill.color}18`,
            border: `1px solid ${skill.color}30`,
          }}
        >
          <skill.icon style={{ color: skill.color }} className="text-2xl" />
        </div>
      </div>

      {/* Info */}
      <h3 className="font-bold text-white mb-1">{skill.name}</h3>
      <p className="text-white/40 text-xs mb-4 font-inter">{skill.desc}</p>

      {/* Progress Bar */}
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: index * 0.08 }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}aa)` }}
        />
      </div>
      <div className="flex justify-between mt-1.5">
        <span className="text-white/30 text-xs">Proficiency</span>
        <span className="text-xs font-semibold" style={{ color: skill.color }}>{skill.level}%</span>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-cyan-500 top-[-5%] left-[-10%]" />
      <div className="blob w-[400px] h-[400px] bg-primary bottom-[-5%] right-[-10%]" />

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
            — What I Know —
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            My <span className="gradient-text">Skills</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Technologies and tools I use to bring ideas to life.
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
