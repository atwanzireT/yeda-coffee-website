import { Coffee, Phone } from 'lucide-react'

const links = [
  ['About', '#about'],
  ['Products', '#products'],
  ['Quality', '#quality'],
  ['Sustainability', '#sustainability'],
  ['Contact', '#contact']
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-green-900/10 bg-cream/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-3 text-green-950">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-green-800 text-cream shadow-sm">
            <Coffee className="h-6 w-6" />
          </span>
          <span>
            <span className="block text-lg font-black leading-none tracking-tight">Yeda Coffee</span>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-green-700">Company Ltd</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-green-950/75 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="transition hover:text-green-800">
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-green-800 px-5 py-3 text-sm font-bold text-cream shadow-sm transition hover:bg-green-900 md:flex"
        >
          <Phone className="h-4 w-4" />
          Get in Touch
        </a>
      </div>
    </header>
  )
}
