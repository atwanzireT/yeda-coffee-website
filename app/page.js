import Header from '../components/Header'
import {
  Award,
  CheckCircle2,
  Coffee,
  Globe2,
  Leaf,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Sprout,
  Users,
  ArrowRight
} from 'lucide-react'

const images = {
  greenCoffee:
    'https://i.pinimg.com/736x/6c/dc/3e/6cdc3edc9887b367a92655f9a3ccbf1a.jpg',
  redCherries:
    'https://i.pinimg.com/736x/98/72/9f/98729f5f791418d3429313810ced74a8.jpg',
  redCherriesAlt:
    'https://i.pinimg.com/736x/b4/cc/1e/b4cc1e775cc3625272217d623f328d51.jpg',
  roastedBeans:
    'https://i.pinimg.com/236x/7c/ef/aa/7cefaad829962a0ac31a57ad138b68ad.jpg',
  robustaBeans:
    'https://i.pinimg.com/736x/49/89/5a/49895a94559dc3189b191d92a0d74cc9.jpg'
}

const features = [
  ['Quality Assurance', 'Premium coffee products you can trust.', ShieldCheck],
  ['Sustainable Farming', 'Responsible sourcing from coffee farmers.', Leaf],
  ['Farmer Focused', 'Empowering growers and communities.', Users],
  ['Export Ready', 'Reliable supply for local and global buyers.', Globe2],
  ['Trusted Excellence', 'Committed to consistent coffee standards.', Award]
]

const products = [
  ['Arabica Coffee', images.redCherriesAlt, Coffee],
  ['Robusta Coffee', images.redCherries, Coffee],
  ['Green Coffee Beans', images.greenCoffee, Sprout],
  ['Roasted Coffee', images.roastedBeans, Package],
  ['Robusta Beans', images.robustaBeans, Coffee]
]

const stats = [
  ['500+', 'Coffee Farmers', Leaf],
  ['100+', 'Supply Partners', Package],
  ['20+', 'Markets Served', MapPin],
  ['10+', 'Years Experience', Award]
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#fffaf0] text-[#0f3d2e]">
      <Header />

      <section id="home" className="relative overflow-hidden px-6 pb-14 pt-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative z-10">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#eaf3dc] px-4 py-2 text-sm font-semibold text-[#1f6f2a]">
              <Leaf className="h-4 w-4" />
              Premium Ugandan Coffee
            </p>

            <h1 className="max-w-3xl text-5xl font-extrabold leading-tight tracking-tight text-[#063f2b] md:text-7xl">
              Cultivating Coffee.
              <br />
              <span className="text-[#1f6f2a]">Nourishing Lives.</span>
            </h1>

            <div className="mt-6 h-1 w-20 rounded-full bg-[#1f6f2a]" />

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-700">
              Yeda Coffee Company Limited sources, processes, markets, and
              exports high-quality Ugandan coffee from Kasese and the Rwenzori
              region.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1f6f2a] px-7 py-4 font-bold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#15551f]"
              >
                <Leaf className="h-5 w-5" />
                Our Products
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1f6f2a] bg-white/70 px-7 py-4 font-bold text-[#0f3d2e] transition hover:bg-white"
              >
                <Users className="h-5 w-5" />
                About Us
              </a>
            </div>
          </div>

          <div className="relative">
            <img
              src={images.redCherries}
              alt="Red coffee cherries on a coffee tree"
              className="h-[520px] w-full rounded-b-[4rem] rounded-t-[2rem] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="relative z-20 px-6">
        <div className="mx-auto grid max-w-6xl gap-6 rounded-3xl border border-[#e7ddc8] bg-white/95 p-6 shadow-xl backdrop-blur md:grid-cols-5">
          {features.map(([title, text, Icon]) => (
            <div
              key={title}
              className="py-4 text-center md:border-r md:border-[#e7ddc8] last:border-r-0"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#edf5df]">
                <Icon className="h-8 w-8 text-[#1f6f2a]" />
              </div>

              <h3 className="font-bold text-[#0f3d2e]">{title}</h3>

              <p className="mx-auto mt-3 max-w-36 text-sm leading-6 text-gray-600">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#1f6f2a]">
              About Us
            </p>

            <h2 className="text-4xl font-extrabold leading-tight text-[#063f2b] md:text-5xl">
              Driving Coffee Trade
              <br />
              For A Better Future
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-gray-700">
              We work with farmers, farmer groups, cooperatives, suppliers, and
              business partners to improve coffee quality, promote sustainable
              production, and create reliable market opportunities.
            </p>

            <div className="mt-6 space-y-3">
              {[
                'Quality Ugandan coffee',
                'Farmer partnerships',
                'Reliable supply chain',
                'Sustainable sourcing'
              ].map((item) => (
                <p key={item} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle2 className="h-5 w-5 text-[#1f6f2a]" />
                  {item}
                </p>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 font-bold text-[#1f6f2a]"
            >
              Learn more about us
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="relative">
            <img
              src={images.greenCoffee}
              alt="Green coffee beans"
              className="h-[420px] w-full rounded-3xl object-cover shadow-xl"
            />

            <div className="absolute bottom-6 right-6 max-w-xs rounded-3xl bg-[#063f2b] p-8 text-white shadow-xl">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white">
                <Leaf className="h-8 w-8 text-[#1f6f2a]" />
              </div>

              <h3 className="text-2xl font-bold">Our Vision</h3>

              <p className="mt-3 leading-7 text-[#f7f1df]">
                To be a trusted Ugandan coffee company known for quality,
                sustainability, and strong farmer partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto grid max-w-6xl gap-6 rounded-3xl bg-[#f1f6e7] p-6 md:grid-cols-4">
          {stats.map(([number, label, Icon]) => (
            <div key={label} className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow">
                <Icon className="h-8 w-8 text-[#1f6f2a]" />
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-[#063f2b]">
                  {number}
                </h3>
                <p className="font-semibold text-gray-700">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-center text-sm font-bold uppercase tracking-widest text-[#1f6f2a]">
            Our Products
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {products.map(([title, image, Icon]) => (
              <div
                key={title}
                className="overflow-hidden rounded-2xl border border-[#e7ddc8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={image}
                  alt={title}
                  className="h-40 w-full object-cover"
                />

                <div className="p-5">
                  <div className="-mt-12 mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow">
                    <Icon className="h-7 w-7 text-[#1f6f2a]" />
                  </div>

                  <h3 className="font-bold text-[#0f3d2e]">{title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-bold text-[#1f6f2a]"
            >
              View all products
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative overflow-hidden bg-[#063f2b] px-6 py-16 text-white"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${images.redCherriesAlt})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        <div className="relative mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div>
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#9fcf8d] bg-[#1f6f2a]">
              <Phone className="h-9 w-9" />
            </div>

            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#d8b15a]">
              Contact Us
            </p>

            <h2 className="text-4xl font-extrabold">Work with Yeda Coffee</h2>

            <p className="mt-4 max-w-xl text-[#f7f1df]">
              For coffee supply, partnerships, farmer coordination, and export
              inquiries, get in touch with our team.
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
            <div className="space-y-4 text-[#f7f1df]">
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-[#d8b15a]" />
                P.O. Box 431420, Kasese, Uganda
              </p>

              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#d8b15a]" />
                +256 393 001 626
              </p>

              <p className="flex items-center gap-3">
                <Coffee className="h-5 w-5 text-[#d8b15a]" />
                info@yedacoffee.com
              </p>
            </div>

            <a
              href="tel:+256393001626"
              className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#1f6f2a] px-7 py-4 font-bold text-white transition hover:bg-[#2f7d32]"
            >
              <Phone className="h-5 w-5" />
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#042f21] px-6 py-8 text-center text-[#f7f1df]">
        <p>© 2026 Yeda Coffee Company Limited. All rights reserved.</p>
      </footer>
    </main>
  )
}