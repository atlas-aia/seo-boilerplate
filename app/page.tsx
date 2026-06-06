import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Nav */}
      <nav className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="text-xl font-bold tracking-tight">
            Business<span className="text-blue-600">Name</span>
          </a>
          <div className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded-lg">
              Free Quote
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-zinc-50">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-600 font-semibold mb-2">Trusted since 2010</p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Professional [Service] in [City, ST]
            </h1>
            <p className="text-lg text-zinc-600 mb-6">
              Licensed, insured, and 5-star rated. We help local businesses and
              homeowners with fast, reliable service. Free estimates — no
              obligation.
            </p>
            <div className="flex gap-3">
              <a
                href="tel:+15550000000"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
              >
                Call Now
              </a>
              <a
                href="#contact"
                className="border border-zinc-300 px-6 py-3 rounded-lg font-semibold hover:bg-zinc-100"
              >
                Get Quote
              </a>
            </div>
            <div className="flex gap-6 mt-6 text-sm text-zinc-500">
              <span>⭐ 4.9/5 (200+ reviews)</span>
              <span>🏆 Licensed &amp; Insured</span>
              <span>⚡ Same-day service</span>
            </div>
          </div>
          <div className="relative h-80 md:h-96 bg-zinc-200 rounded-xl overflow-hidden">
            <Image
              src="/hero-placeholder.jpg"
              alt="Professional [service] team at work in [city]"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Service One",
              desc: "Expert [service] for residential and commercial clients in [city] and surrounding areas.",
              icon: "🔧",
            },
            {
              title: "Service Two",
              desc: "Fast, reliable [service] with same-day availability. Fully licensed and insured.",
              icon: "⚡",
            },
            {
              title: "Service Three",
              desc: "Comprehensive [service] solutions tailored to your specific needs and budget.",
              icon: "✅",
            },
          ].map((s) => (
            <div key={s.title} className="border rounded-xl p-6 hover:shadow-md">
              <p className="text-3xl mb-3">{s.icon}</p>
              <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-zinc-600 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-blue-100 mb-6">
            Free estimates. No obligation. Same-day response.
          </p>
          <a
            href="tel:+15550000000"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-50"
          >
            Call (555) 000-0000
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 text-zinc-400 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm">
          <p className="mb-2 font-semibold text-white text-lg">Business Name</p>
          <p>123 Main St, City, ST 00000 | (555) 000-0000</p>
          <p className="mt-4">
            &copy; {new Date().getFullYear()} Business Name. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
