export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 py-10 overflow-hidden">
      {/* bg blob */}
      <div className="blob w-96 h-96 bg-primary -bottom-40 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
        <div className="text-center md:text-left">
          <span className="text-2xl font-bold gradient-text font-outfit">SQA</span>
          <span className="text-white/30">.</span>
          <p className="text-white/40 text-sm mt-1">Building beautiful digital experiences.</p>
        </div>

        <nav className="flex gap-6 text-sm text-white/40">
          {['Home', 'About', 'Skills', 'Projects', 'Contact'].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-primary transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </nav>

        <p className="text-white/30 text-sm">
          © {year} Shaikh Qamar Abbas. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
