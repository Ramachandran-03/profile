export default function PortfolioWebsite() {
  const services = [
    "Website Development",
    "Mobile App Development",
    "Billing Software",
    "Logo Design",
    "Advertising Brochure Design",
    "UI/UX Design",
  ];

  const projects = Array.from({ length: 108 }, (_, i) => ({
    title: `Project ${i + 1}`,
    category:
      i % 4 === 0
        ? "Web Development"
        : i % 4 === 1
        ? "Mobile App"
        : i % 4 === 2
        ? "Billing Software"
        : "Branding & Design",
    description:
      "Modern business solution with professional UI/UX, responsive design, and high performance.",
  }));

  return (
    <div className="bg-black text-white min-h-screen scroll-smooth">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">
            RAMACHANDRAN <span className="text-cyan-400">K</span>
          </h1>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-cyan-400 transition">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#services" className="hover:text-cyan-400 transition">Services</a>
            <a href="#works" className="hover:text-cyan-400 transition">My Works</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden px-6"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-500/10 to-pink-500/20 blur-3xl"></div>

        <div className="relative z-10 max-w-5xl text-center">
          <div className="animate-pulse inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-6 text-cyan-300 text-sm">
            3+ Years Experience • Freelance Developer & Designer
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Build Your
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              {" "}Digital Future
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            I create modern websites, mobile apps, billing software,
            branding designs, brochures, and powerful digital experiences
            for businesses with beautiful UI/UX and affordable pricing.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mt-10">
            <a
              href="#contact"
              className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition text-black font-bold shadow-2xl shadow-cyan-500/30"
            >
              Hire Me
            </a>

            <a
              href="#works"
              className="px-8 py-4 rounded-2xl border border-white/20 hover:border-cyan-400 hover:text-cyan-300 transition"
            >
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-cyan-400 font-semibold mb-3">ABOUT ME</div>
            <h2 className="text-4xl font-bold mb-6">
              Professional Freelancer for Modern Businesses
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Hi, I’m RAMACHANDRAN K — a passionate freelancer specializing in
              web development, app development, billing software, logo design,
              and advertising brochure creation.
            </p>

            <p className="text-gray-400 leading-relaxed">
              I focus on beautiful modern UI/UX design, responsive development,
              smooth animations, and lead generation strategies that help
              businesses grow online.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-cyan-400 transition">
              <h3 className="text-5xl font-bold text-cyan-400">108+</h3>
              <p className="text-gray-300 mt-3">Projects Completed</p>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-purple-400 transition">
              <h3 className="text-5xl font-bold text-purple-400">3+</h3>
              <p className="text-gray-300 mt-3">Years Experience</p>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-pink-400 transition">
              <h3 className="text-5xl font-bold text-pink-400">100%</h3>
              <p className="text-gray-300 mt-3">Client Support</p>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-green-400 transition">
              <h3 className="text-5xl font-bold text-green-400">24/7</h3>
              <p className="text-gray-300 mt-3">Quick Response</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-cyan-400 font-semibold mb-3">SERVICES</div>
            <h2 className="text-4xl font-bold">What I Offer</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-black/40 border border-white/10 hover:border-cyan-400 rounded-3xl p-8 transition duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 mb-6"></div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-300 transition">
                  {service}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Professional and affordable digital solutions designed to help
                  your business grow faster online.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="works" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-cyan-400 font-semibold mb-3">MY WORKS</div>
          <h2 className="text-4xl font-bold">100+ Projects Portfolio</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-cyan-400 transition duration-300 hover:-translate-y-2"
            >
              <div className="h-52 bg-gradient-to-br from-cyan-500/30 via-purple-500/20 to-pink-500/30"></div>

              <div className="p-6">
                <div className="text-cyan-400 text-sm mb-2">
                  {project.category}
                </div>

                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>

                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-cyan-400 font-semibold mb-3">CONTACT</div>
          <h2 className="text-5xl font-bold mb-6">
            Let’s Build Something Amazing
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed mb-12">
            Looking for a professional freelancer for your business? Contact me
            today for websites, apps, billing software, branding, and creative
            digital solutions.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6">Contact Details</h3>

              <div className="space-y-5 text-gray-300">
                <div>
                  <div className="text-sm text-gray-500">Phone</div>
                  <div className="text-lg">7604859105</div>
                </div>

                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <div className="text-lg break-all">
                    ramachandrankannan03@gmail.com
                  </div>
                </div>
              </div>
            </div>

            <form className="bg-black/40 border border-white/10 rounded-3xl p-8 space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <textarea
                rows="5"
                placeholder="Project Details"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              ></textarea>

              <button className="w-full bg-cyan-500 hover:bg-cyan-400 transition text-black font-bold py-4 rounded-2xl shadow-lg shadow-cyan-500/30">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        © 2026 RAMACHANDRAN K • Freelance Developer & Designer
      </footer>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/917604859105"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-green-500 flex items-center justify-center text-3xl shadow-2xl shadow-green-500/40 hover:scale-110 transition z-50"
      >
        💬
      </a>
    </div>
  );
}
